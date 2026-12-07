import DevelopmentTools from "./DevelopmentTools";
import Workstation from "./Workstation";

export default function UsesSections() {
  return (
    <div className="flex flex-col gap-20">
      <Workstation />
      <DevelopmentTools />
    </div>
  );
}
