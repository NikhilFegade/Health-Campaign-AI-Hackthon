import DomainStatusTable from '../DomainStatusTable';

export default function DomainStatusTableExample() {
  const mockData = [
    { domain: "Maternal Health", planned: 24, completed: 24, completedAugust: 1, ongoing: 0, sharedWithNodal: 18, improved: 20, statusUnknown: 4 },
    { domain: "Child Health", planned: 3, completed: 3, completedAugust: 0, ongoing: 0, sharedWithNodal: 3, improved: 1, statusUnknown: 2 },
    { domain: "Family Planning", planned: 18, completed: 18, completedAugust: 1, ongoing: 0, sharedWithNodal: 16, improved: 14, statusUnknown: 4 },
    { domain: "Communicable Disease", planned: 19, completed: 18, completedAugust: 2, ongoing: 1, sharedWithNodal: 14, improved: 10, statusUnknown: 8 },
    { domain: "Routine Immunization", planned: 3, completed: 3, completedAugust: 0, ongoing: 0, sharedWithNodal: 2, improved: 1, statusUnknown: 2 },
    { domain: "Hospital Services", planned: 36, completed: 34, completedAugust: 2, ongoing: 2, sharedWithNodal: 23, improved: 13, statusUnknown: 21 },
    { domain: "Data Quality", planned: 1, completed: 1, completedAugust: 0, ongoing: 0, sharedWithNodal: 1, improved: 1, statusUnknown: 0 },
    { domain: "National Program", planned: 1, completed: 1, completedAugust: 0, ongoing: 0, sharedWithNodal: 1, improved: 0, statusUnknown: 1 },
  ];

  return (
    <div className="p-4">
      <DomainStatusTable 
        data={mockData}
        onViewDetails={(domain) => console.log('View details for:', domain)}
      />
    </div>
  );
}
