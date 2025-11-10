import { useProperties } from '../contexts/PropertiesContext';
import { useFamilyMembers } from '../contexts/FamilyMembersContext';
import StatCard from '../components/StatCard';

const Dashboard = () => {
  const { properties } = useProperties();
  const { members } = useFamilyMembers();

  const totalProperties = properties.length;
  const totalMembers = members.length;
  const totalValue = properties.reduce(
    (sum, property) => sum + property.estimatedValue,
    0
  );
  const activeProperties = properties.filter(
    (p) => p.status === 'active'
  ).length;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Properties"
          value={totalProperties}
          icon="🏘️"
          color="blue"
        />
        <StatCard
          title="Active Properties"
          value={activeProperties}
          icon="✅"
          color="green"
        />
        <StatCard
          title="Family Members"
          value={totalMembers}
          icon="👥"
          color="purple"
        />
        <StatCard
          title="Total Value"
          value={formatCurrency(totalValue)}
          icon="💰"
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Properties */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
            Recent Properties
          </h2>
          <div className="space-y-3">
            {properties.slice(0, 5).map((property) => (
              <div
                key={property.id}
                className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-md"
              >
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">
                    {property.name}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {property.location}
                  </p>
                </div>
                <span
                  className={`px-2 py-1 text-xs rounded-full ${
                    property.status === 'active'
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-200'
                  }`}
                >
                  {property.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Property Distribution */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
            Property Types
          </h2>
          <div className="space-y-3">
            {Object.entries(
              properties.reduce((acc, property) => {
                acc[property.type] = (acc[property.type] || 0) + 1;
                return acc;
              }, {})
            ).map(([type, count]) => (
              <div
                key={type}
                className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-md"
              >
                <span className="font-medium text-gray-800 dark:text-white capitalize">
                  {type}
                </span>
                <span className="text-gray-600 dark:text-gray-400">
                  {count} {count === 1 ? 'property' : 'properties'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
