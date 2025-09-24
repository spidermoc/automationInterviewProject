import { describe, expect, test } from 'vitest';

import companyData from './content/company.json';


// This first exercise will focus on implementing some function to display information based on the company.json file
// which can be found in the folder "content". Each test represent a task to implement (each one will have its
// own description). The tests can be ran using the command "yarn test:ex1".
// Before adding any code, please read the "README.md" file in the root of the project.


describe('Exercise 1', () => {
  // Task 1: Create a type to save employee information:
  // This type should contain all the employee information with instead of "isManager", a "role" property which can
  // either be "manager" or "employee". If the value is manager, the the type should also have a "subordinateIds"
  // property containing an array of of managed employee id but not if the value is employee.

  test('Create a type to save employee information', () => {
    // Base structure shared by all employees
    type BaseEmployee = {
      id: number;
      firstName: string;
      lastName: string;
      jobTitle: string;
      email: string;
      phone: string;
    };

    // Manager type extends BaseEmployee and includes subordinateIds
    type Manager = BaseEmployee & {
      role: 'manager';
      subordinateIds: number[];
    };

    // Regular employee type extends BaseEmployee without subordinateIds
    type Employee = BaseEmployee & {
      role: 'employee';
    };

    // Union type that can be either a Manager or an Employee
    type EmployeeInformation = Manager | Employee;

    // Define the type for employees from the JSON
    type RawEmployee = {
      id: number;
      'first name': string;
      'last name': string;
      'job title': string;
      email: string;
      phone: string;
      isManager: boolean;
      subordinateIds?: number[];
    };

    // Select one manager and one employee from the JSON data
    const rawManager = companyData.employees.find((e: RawEmployee) => e.isManager) as RawEmployee;
    const rawEmployee = companyData.employees.find((e: RawEmployee) => !e.isManager) as RawEmployee;

    // Transform the raw manager data to match the Manager type
    const manager: EmployeeInformation = {
      id: rawManager.id,
      firstName: rawManager['first name'],
      lastName: rawManager['last name'],
      jobTitle: rawManager['job title'],
      email: rawManager.email,
      phone: rawManager.phone,
      role: 'manager',
      subordinateIds: rawManager.subordinateIds || [],
    };

    // Transform the raw employee data to match the Employee type
    const employee: EmployeeInformation = {
      id: rawEmployee.id,
      firstName: rawEmployee['first name'],
      lastName: rawEmployee['last name'],
      jobTitle: rawEmployee['job title'],
      email: rawEmployee.email,
      phone: rawEmployee.phone,
      role: 'employee',
    };



    expect(Object.keys(manager)).toContain('subordinateIds');
    expect(Object.keys(employee)).not.toContain('subordinateIds');
  });

  // Task 2: Return several information about the company employees
  // The employee list should be loaded from company.json file.

  test('Return several information about the company employees', () => {
    type Employee = {
      id: number;
      isManager: boolean;
      subordinateIds?: number[];
    };
    
    let employees = [...companyData.employees];    // first, all employees
    
    // All employees
    expect(employees.length).toEqual(24);

    // All non manager employees
    employees = companyData.employees.filter((e: Employee) => !e.isManager);  // only non-managers
    expect(employees.length).toEqual(20);

    // Top manager employees (employees who are not managed by anyone)
    employees = companyData.employees.filter((e: Employee) => 
      e.isManager && !companyData.employees.some((m: Employee) => 
        m.isManager && m.subordinateIds?.includes(e.id)
      )
    );  // only those who aren't managed by anyone
    expect(employees.length).toEqual(1);
  });

  // Task 3: Create a function which will take an employee id as parameter and return the amount of subordinates
  // under them. The returned value should take direct and indirect subordinates into account.
  // The employee list should be loaded from company.json file.
  // Tip: You can modify the function signature

  test('Create a function to display amount of subordinates', () => {
    //const employees = [];
    //const getSubordinatesAmount = (id: number): number => -1;

  // Define a type for employees with the properties needed
  type Employee = {
    id: number;
    subordinateIds?: number[];
  };

  // Transform employee data structure and create a lookup Map in one step:
  // Map each employee Id to their list of subordinate Ids (empty array if not a manager)
  const employeeMap = new Map(
    companyData.employees.map(e => [e.id, e.subordinateIds || []] as [number, number[]])
  );

  // Function to calculate total number of subordinates (direct + indirect)
  const getSubordinatesAmount = (id: number): number => {
    const visited = new Set<number>();  // Track which employees we've already counted

    // Helper function to explore all subordinates
    const countSubordinates = (employeeId: number) => {
      const subordinates = employeeMap.get(employeeId) || [];  // Get direct subordinates
      subordinates.forEach(subId => {
        if (!visited.has(subId)) {
          visited.add(subId);           // Mark as visited to avoid counting twice
          countSubordinates(subId);     // Recursively explore their subordinates
        }
      });
    };

    countSubordinates(id);              // Start counting from the given employee ID
    return visited.size;                // Return total number of unique subordinates found
  };

    expect(getSubordinatesAmount(67)).toEqual(0);
    expect(getSubordinatesAmount(4)).toEqual(10);
    expect(getSubordinatesAmount(2)).toEqual(11);
    expect(getSubordinatesAmount(1)).toEqual(23);
  });
});
