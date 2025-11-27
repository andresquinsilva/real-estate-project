CREATE OR REPLACE FUNCTION get_branch_address(
  p_branchno IN DH_BRANCH.BRANCH_NO%TYPE
)
RETURN VARCHAR2
AS
  v_addr VARCHAR2(200);
BEGIN
  SELECT street || ', ' || city
  INTO   v_addr
  FROM   DH_BRANCH
  WHERE  branch_no = p_branchno;

  RETURN v_addr;
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    RETURN 'Not found';
END;
/
SHOW ERRORS;
