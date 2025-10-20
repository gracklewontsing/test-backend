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

/**
 * Recursive traversal of category structure to get all paths
 * @param { object } category - current category node eg { id, name, subcategories }
 * @param { string } currentPath - current path string
 * @param { string [] } paths - array to collect paths
 */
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

/**
 * recursive search for category by id returning the category object
 * @param { object } category - the current category node
 * @param { number } id - the id to search for
 * @returns { object | null } - the found category or null
 */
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

/**
 * Handle JSON response with all category paths
 * @param {object} req 
 * @param {object} res 
 */
export const getCategoryPaths =(req, res) => {
    const paths = [];
    getCategoryPathsRecursive(structure, '', paths);
    res.json(paths);
}

/**
 * Handle JSON response with category by id
 * @param {object} req 
 * @param {object} res 
 */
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