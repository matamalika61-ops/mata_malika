const rows = [
  ["Design capacity","72 MW","54 MW"],
  ["Gross head","113 m","85 m"],
  ["Design discharge","81.79 m³/s","81.19 m³/s"],
  ["Headrace tunnel","8,598.5 m","6,700 m"],
  ["Turbines","2 × 36 MW","2 × 27 MW"],
  ["Wet season","296.86 GWh","223.73 GWh"],
  ["Dry season","146.63 GWh","115.86 GWh"],
  ["Annual energy","443.49 GWh","339.59 GWh"],
  ["Cost (NPR million)","14,020.859","7,380.175"],
  ["Cost (USD million)","105.50","55.53"],
  ["Project IRR","16.44%","19.89%"],
  ["Economic IRR","18.76%","28.13%"],
  ["Debt service coverage","1.34","1.78"],
  ["Benefit–cost ratio","1.65","2.04"],
  ["Payback period","12 years","12 years"],
];

function Comparison({financial = false}) {
  return <table className="w-full table-fixed text-xs sm:text-base text-right tabular-nums">
    <thead className="bg-stone-100">
      <tr><th className="text-left p-2 w-[36%]">Indicator</th><th>Malumela</th><th>Maakali</th></tr>
    </thead>
    <tbody>{(financial ? rows.slice(8) : rows.slice(0,8)).map(([label,a,b])=>
      <tr key={label} className="border-b">
        <th scope="row" className="text-left font-medium py-3 pl-2">{label}</th>
        <td className="p-1">{a}</td><td className="p-1">{b}</td>
      </tr>
    )}</tbody>
  </table>;
}

const projects = [
  {
    name: "Malumela Seti Nadi",
    company: "Mata Malika Energy Multiple Private Limited",
    plan: "/media/up.jpg",
    description: "A reservoir would hold 791,000 m³ for four hours of peak generation. A 149 m desander would remove sediment before water enters the tunnel leading to the powerhouse.",
  },
  {
    name: "Maakali Seti Cascade",
    company: "Surma Sarowar Hydropower Pvt. Ltd.",
    plan: "/media/down.jpg",
    description: "Maakali would receive water directly from Malumela’s outlet, avoiding a second diversion dam. After driving another pair of turbines, the water would return to the Seti.",
  },
];

export default function Cascade() {
  return <section id="cascade" className="border-t py-16 text-neutral-900">
    <div className="mx-auto px-4 max-w-6xl">
      <h1 className="font-serif font-bold text-4xl text-center">Two projects on the Seti River</h1>
      <p className="max-w-3xl mx-auto text-center text-gray-600 leading-relaxed mt-5">
        The two proposed stations would use the same water in sequence. Their designs share a catchment of 2,569 km² and include about 15.3 km of headrace tunnels.
      </p>
      <div className="grid md:grid-cols-2 gap-10 my-10">
        {projects.map(project=><article key={project.name} className="flex flex-col">
          <h3 className="text-2xl font-serif font-semibold">{project.name}</h3>
          <p className="text-sm text-gray-600 mt-2">{project.company}</p>
          <p className="my-4 leading-relaxed text-gray-700">{project.description}</p>
          <a href={project.plan} target="_blank" rel="noreferrer" className="mt-auto text-sm underline underline-offset-4">
            <img src={project.plan} loading="lazy" alt={project.name+" engineering layout"} className="w-full aspect-video object-contain border rounded-lg mb-3"/>
            Open full-size layout
          </a>
        </article>)}
      </div>
      <div className="max-w-3xl mx-auto space-y-5 leading-relaxed">
        <h3 className="font-serif font-bold text-2xl">Brochure design figures</h3>
        <Comparison/>
        <p><strong>Capacity:</strong> The brochures total 126 MW. A ministry letter lists Maakali at 52 MW rather than 54 MW, so the combined capacity is provisional.</p>
        <p><strong>Malumela estimates:</strong> The project overview uses 448.35 GWh per year. The brochure’s seasonal figures total 443.49 GWh, while its introduction gives 449.37 GWh. Brochure editions also differ on gross head (113 or 115 m). The final design report is needed to confirm these figures.</p>
        <details className="border-t pt-5">
          <summary className="cursor-pointer font-semibold">Historical financial projections</summary>
          <p className="my-4">Both brochures model a build, own, operate and transfer arrangement with 70% debt, 30% equity, 10% loan interest and an exchange rate of NPR 132.90 per US dollar. These projections are not actual returns.</p>
          <Comparison financial/>
        </details>
        <details className="border-t pt-5">
          <summary className="cursor-pointer font-semibold">Development, grid and environmental review</summary>
          <div className="space-y-4 mt-4">
            <p>The profiles date the detailed project reports to December 2023 for Malumela and February 2024 for Maakali. Both list power purchase applications in March 2024 and environmental assessments scheduled for June 2024.</p>
            <p>The initial plans show a 33 km line from Malumela to Basti’s 220 kV substation and a 6 km link from Maakali to Malumela. Later correspondence considers a 400/132 kV connection at Chainpur.</p>
            <p>In 2082 BS, the grid company discussed interconnection and requested investment documents. The Nepal Electricity Authority requested application processing fees. These letters do not confirm a signed power purchase agreement or final grid approval.</p>
            <p>Land parcel identification delayed Maakali’s environmental review. The ministry recommended extending its terms of reference through 2084/03/15 BS. The available records do not confirm environmental clearance for either project.</p>
          </div>
        </details>
      </div>
    </div>
  </section>;
}
