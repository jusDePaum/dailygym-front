import GradientTile from "../components/Tiles/GradientTile.tsx";
import { useState } from 'react';
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCheck, faPaperPlane} from "@fortawesome/free-solid-svg-icons";

function SubmitButton() {
    const [isSubmitted, submitting] = useState(false); /* TODO: Replace this state with API's result */
    if (isSubmitted) {
        return (
            <button className={"rounded-full bg-snow drop-shadow-md cursor-pointer"} style={{
                paddingLeft: "8px",
                paddingRight: "8px",
                paddingTop: "6px",
                paddingBottom: "6px",
            }}><FontAwesomeIcon icon={faCheck} /></button>
        )
    } else {
        return (
            <button className={"rounded-full bg-snow drop-shadow-md cursor-pointer"} style={{
                paddingLeft: "8px",
                paddingRight: "8px",
                paddingTop: "6px",
                paddingBottom: "6px",
            }} onClick={() => submitting(true)}>
                <FontAwesomeIcon icon={faPaperPlane} />
            </button>
        )
    }
}

export default function MainPage() {
    /* TODO: Replace the counter with actual data from API once it's working */

    return (
        <div className={"mainpage h-screen w-screen m-4 bg-slate-200/50 flex items-center justify-center flex-1"}>
            <div className={"flex flex-col items-center justify-center h-full w-full flex-1 my-12 basis-64"}>
                <GradientTile>
                    <div className={"flex gap-6"}>
                        <h1 className={"font-roboto text-2xl font-bold text-white"}>Pompes journalières</h1>
                        <SubmitButton/>
                    </div>
                    <p className={"font-gothic font-light text-5xl text-white self-start"}>27</p>
                </GradientTile>
            </div>
        </div>
    );
}