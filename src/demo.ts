import { Car } from './types/vehicle';

// Demo function that can be called independently
export function runVehicleDemo(): void {
  console.log("=== Vehicle Interface Demo ===");
  
  // Create an instance of Car
  const myCar = new Car("Honda", "Civic", 2024);
  
  console.log(`Car created: ${myCar.year} ${myCar.make} ${myCar.model}`);
  
  // Call the start method
  console.log("Calling start() method:");
  myCar.start();
  
  console.log("=== Demo Complete ===");
}

// Run the demo if this file is executed directly
if (require.main === module) {
  runVehicleDemo();
}