CREATE OR REPLACE PROCEDURE staff_hire_sp(
  p_staff_no    IN  DH_STAFF.STAFF_NO%TYPE,
  p_first_name  IN  DH_STAFF.FIRST_NAME%TYPE,
  p_last_name   IN  DH_STAFF.LAST_NAME%TYPE,
  p_job_title   IN  DH_STAFF.JOB_TITLE%TYPE,
  p_salary      IN  DH_STAFF.SALARY%TYPE,
  p_phone       IN  DH_STAFF.PHONE%TYPE,
  p_email       IN  DH_STAFF.EMAIL%TYPE,
  p_branch_no   IN  DH_STAFF.BRANCH_NO%TYPE,
  p_hire_date   IN  DH_STAFF.HIRE_DATE%TYPE
) AS
BEGIN
  INSERT INTO DH_STAFF(
    STAFF_NO, FIRST_NAME, LAST_NAME, JOB_TITLE, SALARY,
    PHONE, EMAIL, BRANCH_NO, HIRE_DATE
  ) VALUES (
    p_staff_no, p_first_name, p_last_name, p_job_title, p_salary,
    p_phone, p_email, p_branch_no, p_hire_date
  );
  COMMIT;
END;
/
SHOW ERRORS;


CREATE OR REPLACE PROCEDURE new_branch(
  p_branch_no IN DH_BRANCH.BRANCH_NO%TYPE,
  p_street    IN DH_BRANCH.STREET%TYPE,
  p_city      IN DH_BRANCH.CITY%TYPE,
  p_postcode  IN DH_BRANCH.POSTCODE%TYPE,
  p_phone     IN DH_BRANCH.PHONE%TYPE DEFAULT NULL,
  p_email     IN DH_BRANCH.EMAIL%TYPE DEFAULT NULL
) AS
BEGIN
  INSERT INTO DH_BRANCH(branch_no, street, city, postcode, phone, email)
  VALUES (p_branch_no, p_street, p_city, p_postcode, p_phone, p_email);
  COMMIT;
END;
/
SHOW ERRORS;
