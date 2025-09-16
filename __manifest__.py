{
    "name": "CRM Salesperson filter Dropdown",
    "version": "1.0",
    "depends": ["crm", "web"],
    "data": [
        "views/crm_inherit.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "crm_sales_person_filter/static/src/js/sales_person_filter.js",
            "crm_sales_person_filter/static/src/xml/sales_person_filter.xml",
        ]
    },
    "installable": True,
    "application": False,
}

