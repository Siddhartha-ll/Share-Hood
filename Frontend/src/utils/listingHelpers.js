
export const getListingTypeLabel = (type) => {
  switch (type) {
    case "tool":
      return "Tool";
    case "skill":
      return "Skill";
    default:
      return "Other";
  }
};

export const canManageListing = (listing, user) => {
  if (!listing || !user) {
    return false;
  } else if (user.role === "admin") {
    return true;
  } else if (Number(listing.owner_id) === Number(user.id)) {
    return true;
  } else {
    return false;
  }
};

export const countListingsByType = (listings, type) => {
  return listings.filter((listing) => listing.listing_type === type).length;
};
