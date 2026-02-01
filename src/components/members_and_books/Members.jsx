import "../../App.css";
import MembersAndBooks from "./MembersAndBooks.jsx";
import memberIcon from "../../assets/member-white-icon.svg";

function Members() {
  const info = {
    title: "Member",
    dsc: "To create a member and view the members",
    svg: memberIcon,
  };

  return <MembersAndBooks data={info} />;
}

export default Members;
