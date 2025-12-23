



export function AdmissionInfo () {
    return(
        <section>
             {/* Header */}
          <h1 className="bg-[hsl(var(--color-primary))] text-gray-50 py-12 font-bold text-4xl md:text-7xl text-center">
            Admission Form
          </h1>

          <div className="max-w-3xl mx-auto py-10 px-5">
            <h3 className="text-xl md:text-3xl font-bold mb-3">Instructions:</h3>
            <p className="text-base md:text-lg mb-10">
              Kindly fill out the form below, then proceed with payment to secure
              your admission into the
              <strong>Michael School of Computing</strong>.
            </p>
          </div>
        </section>
    );
}