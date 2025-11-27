-- ============================================
-- 99_test_blocks.sql
-- Manual test script for:
--   - new_branch (procedure)
--   - staff_hire_sp (procedure)
--   - get_branch_address (function)
--   - trg_staff_salary_positive (trigger)
-- ============================================

SET SERVEROUTPUT ON;

------------------------------------------------
-- 1) Test new_branch + get_branch_address
------------------------------------------------
DECLARE
  v_branch_no DH_BRANCH.BRANCH_NO%TYPE;
BEGIN
  -- Always pick a new branch number (max + 1) so we don't hit duplicate ID
  SELECT NVL(MAX(BRANCH_NO), 99) + 1
  INTO   v_branch_no
  FROM   DH_BRANCH;

  new_branch(
    v_branch_no,
    '123 King St',
    'Toronto',
    'M5H 2N2',
    '416-555-0123',
    'king@branch.com'
  );

  DBMS_OUTPUT.PUT_LINE(
    'Created branch ' || v_branch_no || ' at ' ||
    get_branch_address(v_branch_no)
  );
END;
/
-- Show latest branches
SELECT *
FROM DH_BRANCH
ORDER BY BRANCH_NO DESC
FETCH FIRST 5 ROWS ONLY;


------------------------------------------------
-- 2) Test staff_hire_sp
------------------------------------------------
DECLARE
  v_staff_no DH_STAFF.STAFF_NO%TYPE;
  v_branch   DH_BRANCH.BRANCH_NO%TYPE;
BEGIN
  -- Always pick a new staff number: max existing + 1
  SELECT NVL(MAX(STAFF_NO), 999) + 1
  INTO   v_staff_no
  FROM   DH_STAFF;

  -- Get any existing branch
  SELECT BRANCH_NO
  INTO   v_branch
  FROM   DH_BRANCH
  FETCH FIRST 1 ROWS ONLY;

  staff_hire_sp(
    v_staff_no,
    'Alex',
    'Rivera',
    'Agent',
    65000,
    '416-555-0133',
    'alex.rivera@example.com',
    v_branch,
    SYSDATE
  );

  DBMS_OUTPUT.PUT_LINE('Hired staff ' || v_staff_no);
END;
/
-- Show latest staff
SELECT STAFF_NO, FIRST_NAME, LAST_NAME, SALARY, BRANCH_NO
FROM DH_STAFF
ORDER BY STAFF_NO DESC
FETCH FIRST 5 ROWS ONLY;


------------------------------------------------
-- 3) Test get_branch_address directly
------------------------------------------------
SELECT get_branch_address(
         (SELECT BRANCH_NO
          FROM DH_BRANCH
          FETCH FIRST 1 ROWS ONLY)
       ) AS ADDR
FROM dual;


------------------------------------------------
-- 4) Test trigger trg_staff_salary_positive
--    (negative salary should be blocked)
------------------------------------------------
DECLARE
  v_staff_no DH_STAFF.STAFF_NO%TYPE := SEQ_STAFF_NO.NEXTVAL;
  v_branch   DH_BRANCH.BRANCH_NO%TYPE;
BEGIN
  -- Get any existing branch
  SELECT BRANCH_NO
  INTO   v_branch
  FROM   DH_BRANCH
  FETCH FIRST 1 ROWS ONLY;

  -- Try to insert a staff member with a negative salary
  INSERT INTO DH_STAFF(
    STAFF_NO, FIRST_NAME, LAST_NAME, JOB_TITLE, SALARY,
    PHONE, EMAIL, BRANCH_NO, HIRE_DATE
  ) VALUES (
    v_staff_no, 'Bad', 'Salary', 'Agent', -5,
    '416-555-0000', 'bad@x.com', v_branch, SYSDATE
  );
  COMMIT;
EXCEPTION
  WHEN OTHERS THEN
    DBMS_OUTPUT.PUT_LINE('Expected error from trigger: ' || SQLERRM);
END;
/
-- Prove there are no rows with negative salary
SELECT *
FROM DH_STAFF
WHERE SALARY < 0;
