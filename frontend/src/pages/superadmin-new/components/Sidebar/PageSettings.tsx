
const PageSettings = () => {
    return [
        {
            id: "course-setting",
            label: "Course Page Setting",       
            actions: [{label:"Edit"},{label:'view'},{label:'delete'}]
        },
         {
            id: "institutes-new",
            label: "Institutes New",       
            actions: [{label:"View Analytics"},{label:'Manage Sub Batches'},{label:"Pending Leaves"},{label:'Revoke Approval Request'},{label:"Update User Status"},{label:'Communicate to Admin'},{label:'View Activity'}]
        }
       
    ];
};

export default PageSettings;