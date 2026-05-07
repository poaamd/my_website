import Student from "./Students/Student.jsx";

function App() {
  return (
    <div className="container">
      <Student
        name="Pouya Ahmadi"
        phoneNumber="(647) - 323 - 4253"
        email="poa.amd@gmail.com"
        location="Toronto, ON"
      />
      <Student
        name="Jane Smith"
        phoneNumber="(098) - 765 - 4321"
        email="jane.smith@example.com"
        location="Los Angeles, CA"
      />
      <Student
        name="John Doe"
        phoneNumber="(123) - 456 - 7890"
        email="john.doe@example.com"
        location="Chicago, IL"
      />
      <Student
        name="Alice Johnson"
        phoneNumber="(555) - 123 - 4567"
        email="alice.johnson@example.com"
        location="Houston, TX"
      />
    </div>
  );
}
export default App;
