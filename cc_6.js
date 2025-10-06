class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  describe() {
    return `${this.name} works in the ${this.department} department.`;
  }}

class Manager extends Employee {
  constructor(name, department, teamSize) {
    super(name, department);
    this.teamSize = teamSize;
  }

describe() {
    return `${this.name} manages the ${this.department} department with a team of ${this.teamSize} people.`;
  }}

class Company {
  constructor() {
    this.employees = [];
  }

addEmployee(employee) {
    this.employees.push(employee);
  }

listEmployees() {
    this.employees.forEach(emp => console.log(emp.describe()));
  }}

const emp1 = new Employee("Mark", "HR");
const emp2 = new Employee("Ryan", "Business Development");
const mgr1 = new Manager("Tyler", "Engineering", 10);
const mgr2 = new Manager("Jake", "Sales", 7);

const myCompany = new Company();
myCompany.addEmployee(emp1);
myCompany.addEmployee(emp2);
myCompany.addEmployee(mgr1);
myCompany.addEmployee(mgr2);

myCompany.listEmployees();
