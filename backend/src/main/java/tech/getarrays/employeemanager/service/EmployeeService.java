package tech.getarrays.employeemanager.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tech.getarrays.employeemanager.model.Employee;
import tech.getarrays.employeemanager.repo.EmployeeRepo;

import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class EmployeeService {

    private final EmployeeRepo employeeRepo;

    public EmployeeService(EmployeeRepo employeeRepo) {
        this.employeeRepo = employeeRepo;
    }

    // ✅ Add new employee
    public Employee addEmployee(Employee employee) {
        // für jeder EMployee wurde ein id erstellt
        employee.setEmployeeCode(UUID.randomUUID().toString());
        return employeeRepo.save(employee);
    }

    // ✅ Get all employees
    public List<Employee> findAllEmployees() {
        return employeeRepo.findAll();
    }

    // ✅ Update existing employee
    public Employee updateEmployee(Employee employee) {
        return employeeRepo.save(employee);
    }

    // ✅ Find employee by ID
    public Employee findEmployeeById(Long id) {
        return employeeRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + id));
    }

    // ✅ Delete employee
    public void deleteEmployee(Long id) {
        employeeRepo.deleteById(id);
    }
}
