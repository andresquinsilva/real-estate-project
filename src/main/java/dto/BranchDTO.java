package dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class BranchDTO {

    @NotBlank(message = "Branch number is required")
    private String branchNo;

    @NotBlank(message = "Street is required")
    @Size(max = 100, message = "Street must be at most 100 characters")
    private String street;

    @NotBlank(message = "City is required")
    @Size(max = 50, message = "City must be at most 50 characters")
    private String city;

    @NotBlank(message = "Postal code is required")
    @Size(max = 10, message = "Postal code must be at most 10 characters")
    private String postalCode;

    // --- Getters and Setters ---
    public String getBranchNo() { 
    	return branchNo; 
    }
    
    public void setBranchNo(String branchNo) { 
    	this.branchNo = branchNo; 
    }

    public String getStreet() { 
    	return street; 
    }
    
    public void setStreet(String street) { 
    	this.street = street; 
    }

    public String getCity() { 
    	return city; 
    }
    
    public void setCity(String city) { 
    	this.city = city; 
    }

    public String getPostalCode() { 
    	return postalCode; 
    }
    
    public void setPostalCode(String postalCode) { 
    	this.postalCode = postalCode; 
    }
}
