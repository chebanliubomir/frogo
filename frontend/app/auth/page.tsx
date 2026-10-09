"use client"

import { useState } from "react";
import Login from "./components/login";
import Registration from "./components/registration";

export default function AuthPage() {

  const [login, setLogin] = useState<boolean>(true)
  
  return (
    <>
      {login ?
        <Login login={login} setLogin={setLogin} /> :
        <Registration login={login} setLogin={setLogin} />
      }

    </>
  )
}
