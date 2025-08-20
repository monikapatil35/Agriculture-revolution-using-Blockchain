// App.js or routes.js
<Routes>
  {/* Farmer */}
  <Route path="/farmer/register" element={<FarmerRegister />} />
  <Route path="/farmer/add-crop" element={<AddCrop />} />
  
  {/* Trader */}
  <Route path="/trader/register" element={<TraderRegister />} />
  <Route path="/trader/buy" element={<BuyFromFarmer />} />
  
  {/* Processor */}
  <Route path="/processor/register" element={<ProcessorRegister />} />
  <Route path="/processor/process" element={<ProcessCrop />} />

  {/* Distributor */}
  <Route path="/distributor/register" element={<DistributorRegister />} />
  <Route path="/distributor/distribute" element={<DistributeProduct />} />
  
  {/* Wholesaler */}
  <Route path="/wholesaler/register" element={<WholesalerRegister />} />
  <Route path="/wholesaler/buy" element={<BuyFromDistributor />} />
  
  {/* Retailer */}
  <Route path="/retailer/register" element={<RetailerRegister />} />
  <Route path="/retailer/buy" element={<BuyFromWholesaler />} />
  
  {/* Consumer */}
  <Route path="/consumer/register" element={<ConsumerRegister />} />
  <Route path="/consumer/buy" element={<BuyFromRetailer />} />
</Routes>
