"use client"

import Header from "@/components/Header/header";
import { useState } from "react";
import Login from "./components/login";
import Registration from "./components/registration";

export default function AuthPage() {

  const [login, setLogin] = useState(true)
  return (
    <>
      <Header />

      {login ?
        <Login login={login} setLogin={setLogin} /> :
        <Registration login={login} setLogin={setLogin} />
      }

    </>
  )
}
