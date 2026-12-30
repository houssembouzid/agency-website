import { Wireframe, type Drawing } from "./Wireframe";

const stages: Drawing[] = ["scope", "wire", "solid", "live"];

/** The four project steps, shown as one cell going from outline to its place in the hive. */
export function Method({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li key={step.title}>
          <div className="flex h-44 items-end border-b border-line pb-6">
            <Wireframe
              name={stages[i]}
              className={i === 3 ? "h-full w-auto" : ["h-[3.1rem] w-auto", "h-[5.4rem] w-auto", "h-[5.4rem] w-auto"][i]}
            />
          </div>
          <h3 className="heading mt-6 text-xl">
            {i + 1}. {step.title}
          </h3>
          <p className="mt-2 leading-7 text-muted">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
