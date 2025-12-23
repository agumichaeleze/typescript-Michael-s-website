import { AdmissionForm } from "@/components/admission/AdmissionForm";
import { AdmissionInfo } from "@/components/admission/AdmissionInfo";


export function Admission () {
    return (
        <>
        <AdmissionInfo />
        <section className="container">
            <AdmissionForm />
        </section>
        </>
    );
}