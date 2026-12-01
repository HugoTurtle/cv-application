import { useState } from "react"
import PersonalDetailsForm from "./components/PersonalDetailsForm.jsx"
import PersonalDetails from "./components/PersonalDetails.jsx";

export default function App() {
  const [submittedPersonalDetailsData, setPersonalDetailsData] = useState(null);
  return (
    <>
      <main>
        <div className="form-container">
          <PersonalDetailsForm onFormSubmit={(data) => setPersonalDetailsData(data)}></PersonalDetailsForm>
        </div>
        <div className="resume-container">
          <PersonalDetails data={submittedPersonalDetailsData}></PersonalDetails>
        </div>
      </main>
    </>
  )
}