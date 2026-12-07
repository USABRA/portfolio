const description =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue. Vestibulum auctor ornare leo, non suscipit magna interdum eu.";

function createPlaceholderItems(section, count) {
  return Array.from({ length: count }, (_, index) => ({
    id: `${section}-${index + 1}`,
    name: "Item Name",
    description,
  }));
}

export const workstationItems = createPlaceholderItems("workstation", 5);
export const developmentToolItems = createPlaceholderItems("development-tool", 3);
