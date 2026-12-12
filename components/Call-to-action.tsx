import Link from "next/link";

export default function CallToAction() {
    return (
        <div>

            <div>
                <h3>Your A1 Starts With Today's Practice.</h3>
                <p>Join students preparing smarter for WAEC and NECO; free to start</p>
                <Link href="/signup" className="bg-blue-500 text-white px-4 py-2 rounded">Start Your First Practice Test</Link>
            </div>
        </div>
    )
}
