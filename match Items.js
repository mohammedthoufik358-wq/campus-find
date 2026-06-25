function itemsMatch(lostItem, foundItem) {
  if (lostItem.category !== foundItem.category) {
    return false;
  }

  const lostName = lostItem.name.toLowerCase();
  const foundName = foundItem.name.toLowerCase();

  if (lostName === foundName) {
    return true;
  }

  if (
    lostName.includes(foundName) ||
    foundName.includes(lostName)
  ) {
    return true;
  }

  return false;
}

module.exports = { itemsMatch };