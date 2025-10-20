const structure = {
    id: 1,
    name: "Electrónica",
    subcategories: [
        {
            id: 2,
            name: "Computadoras",
            subcategories: [
                { id: 5, name: "Laptops", subcategories: [] },
                { id: 6, name: "Desktops", subcategories: [] },
            ],
        },
        { id: 3, name: "Celulares", subcategories: [] },
        { id: 4, name: "Accesorios", subcategories: [] },
    ],
};

function getCategoryPathsRecursive(category, currentPath, paths) {
    const newPath = currentPath ? `${currentPath}/${category.name}` : category.name;

    if (!category.subcategories || category.subcategories.length === 0) {
        paths.push(newPath);
    } else {
        category.subcategories.forEach(sub => {
            getCategoryPathsRecursive(sub, newPath, paths);
        });
    }
}

export const getCategoryPaths =(req, res) => {
    const paths = [];
    console.log('fetching paths...');
    getCategoryPathsRecursive(structure, '', paths);
    res.json(paths);
}