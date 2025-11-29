export default function Navbar() {
    return (
        <>
            <div className={"navbar basis-64 bg-slate-200/50 items-center flex flex-col justify-between m-4 rounded-lg"}>
                <h1 className={"font-gothic font-light text-2xl font-stretch-expanded p-8 text-black"}>Daily Gym</h1>
                <div className={"flex flex-col justify-center items-center flex-1"}>
                    {/* TODO: add links to other pages once they're done */}
                </div>
            </div>
        </>
    )
}