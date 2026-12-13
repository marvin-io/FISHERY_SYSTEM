package com.fishery.repository;

import com.fishery.model.FisheryRecord;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface FisheryRecordRepository extends JpaRepository<FisheryRecord, Long> {

    @Query("""
        SELECT r FROM FisheryRecord r
        WHERE LOWER(r.firstName)          LIKE LOWER(CONCAT('%', :q, '%'))
           OR LOWER(r.surname)            LIKE LOWER(CONCAT('%', :q, '%'))
           OR LOWER(r.permitNumber)       LIKE LOWER(CONCAT('%', :q, '%'))
           OR LOWER(r.boatName)           LIKE LOWER(CONCAT('%', :q, '%'))
           OR LOWER(r.boatRegistrationNo) LIKE LOWER(CONCAT('%', :q, '%'))
           OR LOWER(r.street)            LIKE LOWER(CONCAT('%', :q, '%'))
           OR LOWER(r.municipality)      LIKE LOWER(CONCAT('%', :q, '%'))
           OR LOWER(r.province)          LIKE LOWER(CONCAT('%', :q, '%'))
           OR LOWER(r.address)           LIKE LOWER(CONCAT('%', :q, '%'))
           OR LOWER(r.enginePower)       LIKE LOWER(CONCAT('%', :q, '%'))
           OR LOWER(r.basisOfIncome)     LIKE LOWER(CONCAT('%', :q, '%'))
           OR LOWER(r.fishingGear)        LIKE LOWER(CONCAT('%', :q, '%'))
        """)
    List<FisheryRecord> search(@Param("q") String q, Sort sort);
}