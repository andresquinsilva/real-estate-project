package comp214.dreamhome_api;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import dto.ClientDTO;

@RestController
@RequestMapping("/client")
public class ClientController {

    private final ClientService clientService;

    @Autowired
    public ClientController(ClientService clientService) {
        this.clientService = clientService;
    }

    @PostMapping
    public ResponseEntity<String> createClient(@RequestBody ClientDTO client) {
        clientService.createClient(client);
        return ResponseEntity.ok("Client created successfully");
    }

    @PutMapping("/{id}")
    public ResponseEntity<String> updateClient(@PathVariable String id, @RequestBody ClientDTO client) {
        clientService.updateClient(id, client);
        return ResponseEntity.ok("Client updated successfully");
    }
}