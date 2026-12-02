import Button from '../homeComponent/Button';

export function PortalHeader() {
  return (
    <div className="flex flex-col items-start gap-2 w-full mt-20 mb-10">
      <h2 className="font-semibold tracking-tight text-2xl text-gray-900 capitalize">
        restaurant portal
      </h2>
      <p className="text-sm text-gray-800/80 font-semibold tracking-tight">
        Review capacity limits and process live reservations
      </p>
      <div className="w-30 ">
        <Button
          style={'bg-red-200/20 text-red-600 h-8 shadow'}
          title={'sign out'}
        />
      </div>
    </div>
  );
}
