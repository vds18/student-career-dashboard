
const StatCard = ({ title, value, icon: Icon, color }) => {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-slate-500">{title}</p>
                    <h3 className="text-3xl font-bold mt-2 text-slate-800">
                        {value}
                    </h3>
                </div>

                <div className={`p-4 rounded-xl ${color}`}>
                    <Icon size={25} />
                </div>
            </div>
        </div>
    );
};

export default StatCard;
