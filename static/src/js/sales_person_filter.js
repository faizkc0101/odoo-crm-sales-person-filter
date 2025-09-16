/** @odoo-module **/
import { ListController } from "@web/views/list/list_controller";
import { listView } from "@web/views/list/list_view";
import { registry } from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";
import { onWillStart, useState } from "@odoo/owl";

export class CrmListWithDropdownController extends ListController {
    setup() {
        super.setup();
        this.orm = useService("orm");
        this.state = useState({ users: [] });

        onWillStart(async () => {
            const users = await this.orm.searchRead(
                "res.users",
                [["share", "=", false]],
                ["name", "id"]
            );
            this.state.users = users;
        });
    }

    _onDemoDropdownChange(ev) {
        const id = parseInt(ev.target.value);
        const user = this.state.users.find(u => u.id === id);
        const label = user ? `Salesperson: ${user.name}` : "";

        for (const si of this.env.searchModel.getSearchItems()) {
            if (si.isActive) {
                this.env.searchModel.toggleSearchItem(si.id);
            }
        }
        if (id) {
            this.env.searchModel.createNewFilters([{
                description: label,
                domain: [["user_id", "=", id]],
            }]);
        }
    }
}
registry.category("views").add("crm_demo_dropdown_list", {
    ...listView,
    Controller: CrmListWithDropdownController,
    buttonTemplate: "crm_sales_person_filter.CrmListView.Buttons",
});

