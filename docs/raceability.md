# Traceability Matrix — Person C (Data, QA & Release)

| Requirement                               | UI Page / Action          | API Endpoint             | DB Objects                         | Proof (SQL)                     |
|-------------------------------------------|---------------------------|--------------------------|------------------------------------|---------------------------------|
| Hire new staff via procedure              | Staff Hire form           | POST /api/staff/hire     | DH_STAFF, staff_hire_sp           | Latest staff row                |
| Update staff salary/phone/email           | Staff list inline edit    | PATCH /api/staff/{id}    | DH_STAFF                           | Latest 3 staff rows             |
| Look up branch address using function     | Branch address lookup UI  | GET /api/branches/{id}   | DH_BRANCH, get_branch_address      | Branch + ADDRESS column         |
| Create a new branch via procedure         | New Branch form           | POST /api/branches       | DH_BRANCH, new_branch              | Newest branch row               |
| Register a new client                     | Client Register form      | POST /api/clients        | DH_CLIENT                          | Newest client row               |
| Enforce salary ≥ 0 (data quality)         | Any staff insert/update   | Any DML on DH_STAFF      | trg_staff_salary_positive trigger  | Negative-salary test (ORA-20001)|
