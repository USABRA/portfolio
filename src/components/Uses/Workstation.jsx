import UsesGroup from "./UsesGroup";
import { workstationItems } from "./usesData";

export default function Workstation() {
  return <UsesGroup id="workstation" title="Workstation" items={workstationItems} />;
}
