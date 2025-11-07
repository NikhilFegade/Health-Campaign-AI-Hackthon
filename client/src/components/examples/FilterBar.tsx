import FilterBar from '../FilterBar';

export default function FilterBarExample() {
  return (
    <div className="p-4">
      <FilterBar
        onStatusChange={(status) => console.log('Status changed:', status)}
        onDomainChange={(domain) => console.log('Domain changed:', domain)}
        onTypeChange={(type) => console.log('Type changed:', type)}
        onAnalystChange={(analyst) => console.log('Analyst changed:', analyst)}
        onSearchChange={(search) => console.log('Search changed:', search)}
        onReset={() => console.log('Filters reset')}
      />
    </div>
  );
}
