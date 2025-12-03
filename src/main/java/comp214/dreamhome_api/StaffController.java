package comp214.dreamhome_api;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import dto.StaffDTO;

@RestController
@RequestMapping("/staff")
public class StaffController {

    private final StaffService staffService;

    @Autowired
    public StaffController(StaffService staffService) {
        this.staffService = staffService;
    }

    // --- Hire staff ---
    @PostMapping("/hire")
    public ResponseEntity<String> hireStaff(@RequestBody StaffDTO staff) {
        staffService.hireStaff(
                staff.getFName(),
                staff.getLName(),
                staff.getPosition(),
                staff.getBranchNo(),
                staff.getTelephone()
        );
        return ResponseEntity.ok("Staff hired successfully");
    }

    // --- List staff ---
    @GetMapping
    public ResponseEntity<List<StaffDTO>> listStaff() {
        return ResponseEntity.ok(staffService.listStaff());
    }

    // --- Patch staff ---
    @PatchMapping("/{id}")
    public ResponseEntity<String> patchStaff(@PathVariable String id, @RequestBody StaffDTO staff) {
        staffService.patchStaff(id, staff);
        return ResponseEntity.ok("Staff updated successfully");
    }
}
