package comp214.dreamhome_api.service;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import dto.ClientDTO;

@Service
public class ClientService {

    private final SimpleJdbcCall createClientProc;
    private final SimpleJdbcCall updateClientProc;

    @Autowired
    public ClientService(JdbcTemplate jdbcTemplate) {
        this.createClientProc = new SimpleJdbcCall(jdbcTemplate).withProcedureName("create_client");
        this.updateClientProc = new SimpleJdbcCall(jdbcTemplate).withProcedureName("update_client");
    }

    @Transactional
    public void createClient(ClientDTO client) {
        createClientProc.execute(Map.of(
                "p_clientNo", client.getClientNo(),
                "p_fname", client.getFName(),
                "p_lname", client.getLName(),
                "p_telephone", client.getTelephone()
        ));
    }

    @Transactional
    public void updateClient(String id, ClientDTO client) {
        updateClientProc.execute(Map.of(
                "p_clientNo", id,
                "p_fname", client.getFName(),
                "p_lname", client.getLName(),
                "p_telephone", client.getTelephone()
        ));
    }
}