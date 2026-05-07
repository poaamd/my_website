import style from "./Student.module.css";

function Student(props) {
  return (
    <div className={style.student}>
      <h1 className={style.student_name}>{props.name}</h1>
      <ul className={style.student_info}>
        <li className={style.student_phone}>{props.phoneNumber}</li>
        <li className={style.student_email}>{props.email}</li>
        <li className={style.student_location}>{props.location}</li>
      </ul>
    </div>
  );
}
export default Student;
