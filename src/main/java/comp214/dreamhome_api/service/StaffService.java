package comp214.dreamhome_api.service;

import java.sql.ResultSet;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import dto.StaffDTO;

@Service
public class StaffService {

    private final SimpleJdbcCall hireStaffProc;
    private final SimpleJdbcCall listStaffFunc;
    private final SimpleJdbcCall patchStaffProc;

    @Autowired
    public StaffService(JdbcTemplate jdbcTemplate) {
        this.hireStaffProc = new SimpleJdbcCall(jdbcTemplate).withProcedureName("hire_staff");
        this.listStaffFunc = new SimpleJdbcCall(jdbcTemplate)
                .withFunctionName("get_all_staff")
                .returningResultSet("return", (ResultSet rs, int rowNum) -> {
                    StaffDTO s = new StaffDTO();
                    s.setStaffNo(rs.getString("staff_no"));
                    s.setFName(rs.getString("fname"));
                    s.setLName(rs.getString("lname"));
                    s.setPosition(rs.getString("position"));
                    s.setBranchNo(rs.getString("branch_no"));
                    s.setTelephone(rs.getString("telephone"));
                    return s;
                });
        this.patchStaffProc = new SimpleJdbcCall(jdbcTemplate).withProcedureName("patch_staff");
    }

    @Transactional
    public void hireStaff(String fName, String lName, String position, String branchNo, String telephone) {
        hireStaffProc.execute(Map.of(
                "p_fname", fName,
                "p_lname", lName,
                "p_position", position,
                "p_branchNo", branchNo,
                "p_telephone", telephone
        ));
    }

    @Transactional(readOnly = true)
    public List<StaffDTO> listStaff() {
        Map<String, Object> out = listStaffFunc.execute();
        return (List<StaffDTO>) out.get("return");
    }

    @Transactional
    public void patchStaff(String id, StaffDTO staff) {
        patchStaffProc.execute(Map.of(
                "p_staffNo", id,
                "p_fname", staff.getFName(),
                "p_lname", staff.getLName(),
                "p_position", staff.getPosition(),
                "p_branchNo", staff.getBranchNo(),
                "p_telephone", staff.getTelephone()
        ));
    }
}
