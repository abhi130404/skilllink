import Icon from "../../assets/icons/Icon";
import { useEffect, useState } from "react";
import Loading from "./Loading";
import PopupModal from "./PopupModal";

const TimeLine = ({ data, loading }) => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const formatDate = (timestamp) => {
    if (!timestamp) return "Unknown date";
  
    let date;
  
    if (typeof timestamp === "string") {
      date = new Date(timestamp);
    } else if (typeof timestamp === "object" && "_seconds" in timestamp) {
      date = new Date(timestamp._seconds * 1000);
    } else if (typeof timestamp === "number") {
      date = new Date(timestamp);
    } else {
      return "Unknown date format";
    }
  
    return date.toLocaleString();
  };
  
  useEffect(() => {
    console.log("data come in audit trail", data);
  }, [data]);

  const getActionColor = (action) => {
    switch (action?.toUpperCase()) {
      case 'EDIT':
      case 'UPDATE':
        return { bg: 'bg-blue-500', text: 'text-blue-600', icon: 'edit' };
      case 'AUTO EDIT':
        return { bg: 'bg-purple-500', text: 'text-purple-600', icon: 'automatic' };
      case 'LOGIN':
        return { bg: 'bg-green-500', text: 'text-green-600', icon: 'login' };
      case 'LOGOUT':
        return { bg: 'bg-red-500', text: 'text-red-600', icon: 'logout' };
      case 'CREATE':
        return { bg: 'bg-teal-500', text: 'text-teal-600', icon: 'add' };
      case 'DELETE':
        return { bg: 'bg-rose-500', text: 'text-rose-600', icon: 'delete' };
      default:
        return { bg: 'bg-gray-500', text: 'text-gray-600', icon: 'default' };
    }
  };

  const getActionDisplayName = (action) => {
    switch (action?.toLowerCase()) {
      case 'create': return 'CREATE';
      case 'update': return 'EDIT';
      case 'delete': return 'DELETE';
      default: return action?.toUpperCase() || 'UNKNOWN';
    }
  };

  const handleItemClick = (item) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedItem(null);
  };

const renderFieldChanges = (item) => {
  if (!item.changedFields || !item.previousData || !item.newData) return null;

  return (
    <div className="mt-4">
      <h4 className="font-semibold text-gray-700 border-b pb-1 mb-3">Field Changes</h4>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-2 px-4 border-b border-gray-200 text-left font-medium text-gray-700">
                Field
              </th>
              <th className="py-2 px-4 border-b border-gray-200 text-left font-medium text-red-700">
                Previous Value
              </th>
              <th className="py-2 px-4 border-b border-gray-200 text-left font-medium text-green-700">
                New Value
              </th>
            </tr>
          </thead>
          <tbody>
            {item.changedFields.map((field, fieldIndex) => (
              <tr 
                key={fieldIndex} 
                className={fieldIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className="py-3 px-4 border-b border-gray-200 font-medium text-gray-800">
                  {field}
                </td>
                <td className="py-3 px-4 border-b border-gray-200 text-red-600">
                  {JSON.stringify(item.previousData[field])}
                </td>
                <td className="py-3 px-4 border-b border-gray-200 text-green-600">
                  {JSON.stringify(item.newData[field])}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const renderModalContent = () => {
  if (!selectedItem) return null;

  const actionDisplayName = getActionDisplayName(selectedItem.action);
  const { text, bg } = getActionColor(actionDisplayName);

  return (
    <div className="space-y-6">
      {/* Header Section - Redesigned */}
          <div className="bg-gradient-to-br from-gray-50 to-slate-50 p-5 rounded-xl border border-gray-200 shadow-sm">
     
        <div className="space-y-3">
             <MetadataRow
            label="User"
           value={selectedItem?.userName || 'Unknown User'}
            valueClass="font-semibold text-gray-800 capitalize"
          />
               <MetadataRow
            label="Role"
           value={selectedItem?.userRole || 'Unknown'}
            valueClass="font-semibold text-gray-800 capitalize"
          />
       
           
      
          {selectedItem.ipAddress && (
               <MetadataRow
            label="IP Address"
            value={selectedItem.ipAddress}
            valueClass="font-semibold text-gray-800 capitalize"
          />
         
          )}
          <MetadataRow
            label="Action Type"
            value={selectedItem.action}
            valueClass="font-semibold text-gray-800 capitalize"
          />
          <MetadataRow
            label="Timestamp"
            value={formatDate(selectedItem.timestamp || selectedItem.createdAt)}
          />
            <MetadataRow
            label="Document ID"
            value={selectedItem?.documentId}
          />
          {selectedItem.userAgent && (
            <MetadataRow
              label="User Agent"
              value={selectedItem.userAgent}
              valueClass=" break-words"
            />
          )}

           <MetadataRow
  label={`Changed Fields (${selectedItem.changedFields.length})`}
  value={selectedItem.changedFields.join(', ')}
/>
        </div>
      </div>
    

      {/* Document ID - Redesigned */}
     

   

      {/* Detailed Field Changes */}
      {selectedItem.action === 'update' && renderFieldChanges(selectedItem)}

      {/* Additional Metadata - Redesigned */}
  
    </div>
  );
};

// Helper Components
const InfoCard = ({ icon, label, value, capitalize = false, mono = false }) => (
  <div className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm hover:shadow transition-shadow">
    <div className="p-2 bg-gray-100 rounded-lg">
      <Icon type={icon} className="w-4 h-4 text-gray-500" />
    </div>
    <div className="flex-1 min-w-0">
      <div className=" text-gray-500 font-medium mb-0.5">{label}</div>
      <div className={` font-semibold text-gray-800 truncate ${capitalize ? 'capitalize' : ''} ${mono ? 'font-mono' : ''}`}>
        {value}
      </div>
    </div>
  </div>
);

const MetadataRow = ({ label, value, valueClass = '' }) => (
  <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3 py-2 border-b border-gray-200 last:border-0">
    <span className=" font-semibold text-gray-600 min-w-[120px]">
      {label}:
    </span>
    <span className={` text-gray-700 flex-1 ${valueClass}`}>
      {value}
    </span>
  </div>
);


  return (
    <>
      <div className="py-6 bg-white">
        {loading ? (
          <Loading />
        ) : data && data.length > 0 ? (
          <div className="space-y-4">
            {data.map((item, index) => {
              const actionDisplayName = getActionDisplayName(item.action);
              const { bg, text, icon } = getActionColor(actionDisplayName);
              
              return (
                <div 
                  key={item._id || index} 
                  className="flex cursor-pointer hover:bg-gray-50 transition-colors duration-200 rounded-lg"
              
                >
                  {/* Date/time column */}
                  <div className="lg:w-50 flex-shrink-0 mr-2">
                    <div className="text-(--text-gray) text-right pr-2 break-words ">
                      {formatDate(item.timestamp || item.createdAt)}
                    </div>
                  </div>

                  {/* Timeline line and dot */}
                  <div className="relative flex flex-col items-center w-6 flex-shrink-0">
                    <div className={`absolute top-1 bottom-0 w-px bg-gray-300`}></div>
                    <div className={`w-3 h-3 rounded-full ${bg} z-10 mt-1 flex-shrink-0`}></div>
                  </div>

                  {/* Audit content */}
                  <div className="flex-1 min-w-0 pb-2 ml-2">
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center space-x-2 flex-wrap">
                        <span className={`font-medium ${text} break-words flex items-center gap-1`}>
                          <Icon type={icon} className="w-4 h-4" />
                          {actionDisplayName}
                        </span>
                        <span className="text-(--text-gray)">by</span>
                        <span className="font-medium break-words">
                          {item.userName || 'Unknown User'}
                        </span>
                        <span className="text-(--text-gray)">on</span>
                        <span className="font-medium break-words">
                          {item.collectionName}
                        </span>
                        <div className="flex cursor-pointer items-center gap-1 text-(--text-gray) ml-2"    onClick={() => handleItemClick(item)}>
                          <Icon type="view" className="w-3 h-3" />
                          Click to view details
                        </div>
                      </div>
                    </div>

                 
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center text-(--text-gray) py-8">
            <Icon type="empty" className="w-12 h-12 mx-auto text-gray-300 mb-2" />
            No audit data available
          </div>
        )}
      </div>

      {/* Popup Modal */}
      {showModal && selectedItem && (
        <PopupModal
          title={`Audit Trail Details - ${getActionDisplayName(selectedItem.action)}`}
          size="large"
          onClose={handleCloseModal}
        
        >
          {renderModalContent()}
        </PopupModal>
      )}
    </>
  );
};

export default TimeLine;