import React, {useState} from "react";

import MemberCard from '../MemberCard';
import members from "../memberData";
import Layout from "./Layout";

export default function Home(){
  const [currentMember, setCurrentMember] = useState("bangchan");

  //member.name format: "BangChan", but currentMember is lowercase: "bangchan" --> convert to lowercase, then compare
  const activeMember = members.find(member => member.name.toLowerCase() === currentMember)

  return (
    <Layout>
      <div className="landing">
        <div className="member-container2">
          <div className="current">
            <MemberCard {...activeMember} />
          </div>
        </div>
        <div className="menu">
          {members.map((member, index) => {
            const name = member.name.toLowerCase()
            const isActive = name === currentMember

            return (
              <div className={isActive ? "menu-member": "menu-member-inactive"} key={index}>
                <img
                  src={member.thumbnail}
                  alt={name}
                  onClick={(event) => setCurrentMember(name)}
                />
              </div>
            )
          })}
        </div>
        <div className="menu-smaller">
          {members.map((member, index) => {
            const name = member.name.toLowerCase()
            const isActive = name === currentMember

            return (
              <div className={isActive ? "menu-member": "menu-member-inactive"} key={index}>
                <img
                  src={member.thumbnail}
                  alt={name}
                  onClick={(event) => setCurrentMember(name)}
                />
              </div>
            )
          })}
        </div>

      </div>
    </Layout>
  );
}