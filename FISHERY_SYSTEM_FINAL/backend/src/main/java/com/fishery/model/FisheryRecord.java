package com.fishery.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

@Entity
@Table(name = "fishery_records")
public class FisheryRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(name = "first_name", nullable = false, length = 60)
    private String firstName;
    @Column(name = "middle_name", length = 60)
    private String middleName;
    @NotBlank
    @Column(nullable = false, length = 60)
    private String surname;
    @Column(length = 20)
    private String suffix;

    // Legacy free-text address is retained so existing records remain readable.
    @Column(length = 200)
    private String address;
    @Column(length = 120)
    private String street;
    @Column(length = 100)
    private String municipality;
    @Column(length = 100)
    private String province;
    @Column(name = "contact_number", length = 30)
    private String contactNumber;
    @Column(name = "date_of_birth")
    private LocalDate dateOfBirth;
    @Column(length = 30)
    private String gender;
    @Column(name = "basis_of_income", length = 160)
    private String basisOfIncome;
    @NotNull
    @Column(name = "registration_date", nullable = false)
    private LocalDate registrationDate;

    @Column(name = "permit_number", unique = true, length = 50)
    private String permitNumber;
    @Column(name = "permit_expiry")
    private LocalDate permitExpiry;

    @Column(name = "boat_name", length = 80)
    private String boatName;
    @Column(name = "boat_registration_no", length = 50)
    private String boatRegistrationNo;
    @Column(name = "boat_type", length = 50)
    private String boatType;
    @Column(name = "boat_size", length = 60)
    private String boatSize;
    @Column(name = "engine_power", length = 100)
    private String enginePower;
    @Column(name = "fishing_gear", length = 100)
    private String fishingGear;

    public Long getId() { return id; }
    public void setId(Long v) { this.id = v; }
    public String getFirstName() { return firstName; }
    public void setFirstName(String v) { this.firstName = v; }
    public String getMiddleName() { return middleName; }
    public void setMiddleName(String v) { this.middleName = v; }
    public String getSurname() { return surname; }
    public void setSurname(String v) { this.surname = v; }
    public String getSuffix() { return suffix; }
    public void setSuffix(String v) { this.suffix = v; }
    public String getAddress() { return address; }
    public void setAddress(String v) { this.address = v; }
    public String getStreet() { return street; }
    public void setStreet(String v) { this.street = v; }
    public String getMunicipality() { return municipality; }
    public void setMunicipality(String v) { this.municipality = v; }
    public String getProvince() { return province; }
    public void setProvince(String v) { this.province = v; }
    public String getContactNumber() { return contactNumber; }
    public void setContactNumber(String v) { this.contactNumber = v; }
    public LocalDate getDateOfBirth() { return dateOfBirth; }
    public void setDateOfBirth(LocalDate v) { this.dateOfBirth = v; }
    public String getGender() { return gender; }
    public void setGender(String v) { this.gender = v; }
    public String getBasisOfIncome() { return basisOfIncome; }
    public void setBasisOfIncome(String v) { this.basisOfIncome = v; }
    public LocalDate getRegistrationDate() { return registrationDate; }
    public void setRegistrationDate(LocalDate v) { this.registrationDate = v; }
    public String getPermitNumber() { return permitNumber; }
    public void setPermitNumber(String v) { this.permitNumber = (v == null || v.isBlank()) ? null : v; }
    public LocalDate getPermitExpiry() { return permitExpiry; }
    public void setPermitExpiry(LocalDate v) { this.permitExpiry = v; }
    public String getBoatName() { return boatName; }
    public void setBoatName(String v) { this.boatName = v; }
    public String getBoatRegistrationNo() { return boatRegistrationNo; }
    public void setBoatRegistrationNo(String v) { this.boatRegistrationNo = v; }
    public String getBoatType() { return boatType; }
    public void setBoatType(String v) { this.boatType = v; }
    public String getBoatSize() { return boatSize; }
    public void setBoatSize(String v) { this.boatSize = v; }
    public String getEnginePower() { return enginePower; }
    public void setEnginePower(String v) { this.enginePower = v; }
    public String getFishingGear() { return fishingGear; }
    public void setFishingGear(String v) { this.fishingGear = v; }
}