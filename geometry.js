const isInRange = function (lower, upper, point) {
    return lower <= point && point <= upper;
};

const isPointInBounds = function (cellPos, size, point) {
    return (
        isInRange(cellPos.x, cellPos.x + size, point.x) &&
        isInRange(cellPos.y, cellPos.y + size, point.y)
    );
};

module.exports = {
    isPointInBounds,
};
