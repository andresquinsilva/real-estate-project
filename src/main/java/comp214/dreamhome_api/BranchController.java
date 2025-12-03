package comp214.dreamhome_api;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import comp214.dreamhome_api.service.BranchService;
import dto.BranchDTO;

@RestController
@RequestMapping("/branch")
public class BranchController {

    private final BranchService branchService;

    @Autowired
    public BranchController(BranchService branchService) {
        this.branchService = branchService;
    }

    @PostMapping
    public ResponseEntity<String> createBranch(@RequestBody BranchDTO branch) {
        branchService.createBranch(branch);
        return ResponseEntity.ok("Branch created successfully");
    }

    @GetMapping
    public ResponseEntity<List<BranchDTO>> getAllBranches() {
        return ResponseEntity.ok(branchService.getAllBranches());
    }

    @GetMapping("/{id}")
    public ResponseEntity<BranchDTO> getBranch(@PathVariable String id) {
        return ResponseEntity.ok(branchService.getBranch(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<String> updateBranch(@PathVariable String id, @RequestBody BranchDTO branch) {
        branchService.updateBranch(id, branch);
        return ResponseEntity.ok("Branch updated successfully");
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteBranch(@PathVariable String id) {
        branchService.deleteBranch(id);
        return ResponseEntity.ok("Branch deleted successfully");
    }

    @GetMapping("/{id}/address")
    public ResponseEntity<String> getBranchAddress(@PathVariable String id) {
        return ResponseEntity.ok(branchService.getBranchAddress(id));
    }
}