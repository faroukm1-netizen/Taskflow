import {
  createContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { MemberInterFace } from "../../Types/MockData/MemberType";
import { membersData } from "../../Data/MemberData";


interface ContextType {
  members: MemberInterFace[];
  addMember: (member: Omit<MemberInterFace, "id">) => void;
  updateMember: (
    id: string,
    updatedData: Omit<MemberInterFace, "id">
  ) => void;
  deleteMember: (id: string) => void;
}

export const Context = createContext<ContextType | undefined>(undefined);

interface ProviderInterface {
  children: ReactNode;
}

export default function MembersProvider({ children }: ProviderInterface) {

  const [members, setMembers] = useState<MemberInterFace[]>(()=>{

const savedData = localStorage.getItem('members')

return savedData ? JSON.parse(savedData) : membersData

  });

useEffect(()=>{

localStorage.setItem('members',JSON.stringify(members))

},[members])


  // Add Member
  const addMember = (member: Omit<MemberInterFace, "id">) => {
    const id = crypto.randomUUID();

    setMembers((prevMembers) => [
      ...prevMembers,
      { ...member, id },
    ]);
  };

  // Update Member
  const updateMember = (
    id: string,
    updatedData: Omit<MemberInterFace, "id">
  ) => {
    setMembers((prevMembers) =>
      prevMembers.map((member) =>
        member.id === id
          ? { ...member, ...updatedData }
          : member
      )
    );
  };

  // Delete Member
  const deleteMember = (id: string) => {
    setMembers((prevMembers) =>
      prevMembers.filter((member) => member.id !== id)
    );
  };

  return (
    <Context.Provider
      value={{
        members,
        addMember,
        updateMember,
        deleteMember,
      }}
    >
      {children}
    </Context.Provider>
  );
}
