import UsesGroup from "./UsesGroup";
import { developmentToolItems } from "./usesData";

export default function DevelopmentTools() {
  return <UsesGroup id="development-tools" title="Development tools" items={developmentToolItems} />;
}
