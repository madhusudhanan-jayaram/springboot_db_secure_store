package com.secure.store.config;

import com.secure.store.entity.SensitiveData;
import com.secure.store.repository.SensitiveDataRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataLoader implements CommandLineRunner {

    @Autowired
    private SensitiveDataRepository sensitiveDataRepository;

    @Override
    public void run(String... args) throws Exception {
        // Load sample data only if the database is empty
        if (sensitiveDataRepository.count() == 0) {
            loadSampleData();
        }
    }

    private void loadSampleData() {
        // Sample sensitive data entries
        SensitiveData data1 = new SensitiveData();
        data1.setTitle("Bank Account Information");
        data1.setDescription("Primary checking account details");
        data1.setSensitiveInfo("Account Number: 123456789, Routing: 987654321, PIN: 1234");
        data1.setAdditionalNotes("Primary account for salary deposits");
        data1.setCategory("Banking");
        data1.setCreatedBy("admin");
        data1.setCreatedAt(LocalDateTime.now());

        SensitiveData data2 = new SensitiveData();
        data2.setTitle("Email Account Credentials");
        data2.setDescription("Work email account login information");
        data2.setSensitiveInfo("Username: john.doe@company.com, Password: SecureP@ss123!");
        data2.setAdditionalNotes("Used for all business communications");
        data2.setCategory("Credentials");
        data2.setCreatedBy("admin");
        data2.setCreatedAt(LocalDateTime.now());

        SensitiveData data3 = new SensitiveData();
        data3.setTitle("Social Security Number");
        data3.setDescription("Personal identification number");
        data3.setSensitiveInfo("SSN: 123-45-6789");
        data3.setAdditionalNotes("Required for tax and employment documents");
        data3.setCategory("Personal");
        data3.setCreatedBy("admin");
        data3.setCreatedAt(LocalDateTime.now());

        SensitiveData data4 = new SensitiveData();
        data4.setTitle("Credit Card Information");
        data4.setDescription("Primary credit card details");
        data4.setSensitiveInfo("Card Number: 4532-1234-5678-9012, CVV: 123, Exp: 12/25");
        data4.setAdditionalNotes("Main card for online purchases");
        data4.setCategory("Financial");
        data4.setCreatedBy("admin");
        data4.setCreatedAt(LocalDateTime.now());

        SensitiveData data5 = new SensitiveData();
        data5.setTitle("Database Connection String");
        data5.setDescription("Production database credentials");
        data5.setSensitiveInfo("jdbc:mysql://prod-server:3306/app_db?user=dbuser&password=DbP@ssw0rd!");
        data5.setAdditionalNotes("Only for emergency access");
        data5.setCategory("Technical");
        data5.setCreatedBy("admin");
        data5.setCreatedAt(LocalDateTime.now());

        // Save all sample data
        sensitiveDataRepository.save(data1);
        sensitiveDataRepository.save(data2);
        sensitiveDataRepository.save(data3);
        sensitiveDataRepository.save(data4);
        sensitiveDataRepository.save(data5);

        System.out.println("Sample sensitive data loaded successfully!");
    }
}