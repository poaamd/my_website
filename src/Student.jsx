function Student(props) {
  return (
    <div className="student">
      <h1 className="student_name">{props.name}</h1>
      <ul className="student_info">
        <li className="student_phone">{props.phoneNumber}</li>
        <li className="student_email">{props.email}</li>
        <li className="student_location">{props.location}</li>
      </ul>
    </div>
  );
}
export default Student;
