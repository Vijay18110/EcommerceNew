// breadcrumbMap.js

import { menuItems } from "../Projects/AssociatePanel/constant/ManuItem";


export const breadcrumbMap = {};

menuItems.forEach(menu => {
    if (menu.subItems) {
        menu.subItems.forEach(sub => {
            breadcrumbMap[sub.link] = {
                parent: menu.label,
                label: sub.label,
            };
        });
    } else if (menu.href) {
        breadcrumbMap[menu.href] = {
            parent: null,
            label: menu.label,
        };
    }
});
