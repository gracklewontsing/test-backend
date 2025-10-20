const structure = {
    id: 1,
    name: "Electrónica",
    subcategories: [
        {
            id: 2,
            name: "Computadoras",
            subcategories: [
                { id: 5, name: "Laptops", subcategories: [] },
                {
                    id: 6, name: "Desktops", subcategories: [
                        { id: 7, name: "Gaming", subcategories: [] },
                ] },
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

function findCategoryByIdRecursive(category, id) {
    if (category.id === id) {
        return category;
    }
    if (category.subcategories) {
        for (const sub of category.subcategories) {
            const result = findCategoryByIdRecursive(sub, id);
            if (result) {
                return result;
            }
        }
    }
    return null;
}

export const getCategoryPaths =(req, res) => {
    const paths = [];
    getCategoryPathsRecursive(structure, '', paths);
    res.json(paths);
}

export const getCategoryById = (req, res) => {
    const { id } = req.params;
    const catId = parseInt(id);
    if (isNaN(catId)) {
        return res.status(400).json({ error: "Invalid category ID" });
    }
    const category = findCategoryByIdRecursive(structure, catId);
    if (category) {
        res.json(category);
    } else {
        res.status(404).json({ error: "Category not found" });
    }
}