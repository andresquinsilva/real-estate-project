package comp214.dreamhome_api.service;

import java.sql.ResultSet;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import dto.BranchDTO;

@Service
public class BranchService {

    private final SimpleJdbcCall createBranchProc;
    private final SimpleJdbcCall updateBranchProc;
    private final SimpleJdbcCall deleteBranchProc;
    private final SimpleJdbcCall getBranchFunc;
    private final SimpleJdbcCall getAllBranchesFunc;
    private final SimpleJdbcCall getBranchAddressFunc;

    @Autowired
    public BranchService(JdbcTemplate jdbcTemplate) {
        this.createBranchProc = new SimpleJdbcCall(jdbcTemplate).withProcedureName("create_branch");
        this.updateBranchProc = new SimpleJdbcCall(jdbcTemplate).withProcedureName("update_branch");
        this.deleteBranchProc = new SimpleJdbcCall(jdbcTemplate).withProcedureName("delete_branch");

        this.getBranchFunc = new SimpleJdbcCall(jdbcTemplate).withFunctionName("get_branch");
        this.getAllBranchesFunc = new SimpleJdbcCall(jdbcTemplate)
                .withFunctionName("get_all_branches")
                .returningResultSet("return", (ResultSet rs, int rowNum) -> {
                    BranchDTO b = new BranchDTO();
                    b.setBranchNo(rs.getString("branch_no"));
                    b.setStreet(rs.getString("street"));
                    b.setCity(rs.getString("city"));
                    b.setPostalCode(rs.getString("postal_code"));
                    return b;
                });
        this.getBranchAddressFunc = new SimpleJdbcCall(jdbcTemplate).withFunctionName("get_branch_address");
    }

    @Transactional
    public void createBranch(BranchDTO branch) {
        createBranchProc.execute(Map.of(
                "p_branchNo", branch.getBranchNo(),
                "p_street", branch.getStreet(),
                "p_city", branch.getCity(),
                "p_postalCode", branch.getPostalCode()
        ));
    }

    @Transactional
    public void updateBranch(String id, BranchDTO branch) {
        updateBranchProc.execute(Map.of(
                "p_branchNo", id,
                "p_street", branch.getStreet(),
                "p_city", branch.getCity(),
                "p_postalCode", branch.getPostalCode()
        ));
    }

    @Transactional
    public void deleteBranch(String id) {
        deleteBranchProc.execute(Map.of("p_branchNo", id));
    }

    @Transactional(readOnly = true)
    public BranchDTO getBranch(String id) {
        Map<String, Object> result = getBranchFunc.execute(Map.of("p_branchNo", id));
        BranchDTO branch = new BranchDTO();
        branch.setBranchNo((String) result.get("branch_no"));
        branch.setStreet((String) result.get("street"));
        branch.setCity((String) result.get("city"));
        branch.setPostalCode((String) result.get("postal_code"));
        return branch;
    }

    @Transactional(readOnly = true)
    public List<BranchDTO> getAllBranches() {
        Map<String, Object> out = getAllBranchesFunc.execute();
        return (List<BranchDTO>) out.get("return");
    }

    @Transactional(readOnly = true)
    public String getBranchAddress(String id) {
        Map<String, Object> result = getBranchAddressFunc.execute(Map.of("p_branchNo", id));
        return (String) result.get("address");
    }
}