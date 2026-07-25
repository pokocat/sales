      <div className="px-6 mb-6">
        <div className="bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30 rounded-xl shadow-lg border border-purple-100/50 overflow-hidden">
          {/* 筛选面板标题栏 - 可点击展开/收起 */}
          <motion.div
            onClick={() => setIsFilterExpanded(!isFilterExpanded)}
            className="flex items-center justify-between p-4 cursor-pointer hover:bg-purple-50/50 transition-colors border-b border-purple-100/50"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg shadow-md">
                <Filter className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">高级筛选</h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  {isFilterExpanded ? '点击收起筛选面板' : '点击展开更多筛选选项'}
                </p>
              </div>
              {(filterSource !== 'all' || filterMode !== 'all' || filterSupplyMethods.length > 0 || filterTags.length > 0 || filterCategory !== 'all') && (
                <span className="ml-2 px-2.5 py-1 bg-purple-500 text-white text-xs rounded-full font-medium">
                  {[
                    filterSource !== 'all' ? 1 : 0,
                    filterMode !== 'all' ? 1 : 0,
                    filterSupplyMethods.length,
                    filterTags.length,
                    filterCategory !== 'all' ? 1 : 0
                  ].reduce((a, b) => a + b, 0)} 个筛选条件
                </span>
              )}
            </div>
            <motion.div
              animate={{ rotate: isFilterExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-6 h-6 text-gray-600" />
            </motion.div>
          </motion.div>

          {/* 筛选内容区 - 可展开/收起 */}
          <AnimatePresence>
            {isFilterExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="p-4 space-y-3">
                  {/* 货源筛选 */}
                  <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-indigo-50 p-3 rounded-xl border border-blue-200/60 shadow-sm">
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 mr-1">
                        <div className="p-1.5 bg-white rounded-lg shadow-sm">
                          <Filter className="w-3.5 h-3.5 text-purple-600" />
                        </div>
                        <span className="text-xs font-semibold text-gray-700">货源筛选</span>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFilterSource('all')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          filterSource === 'all'
                            ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md shadow-purple-200'
                            : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-purple-300'
                        }`}
                      >
                        <Layers className="w-3 h-3 inline-block mr-1" />
                        全部货源
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFilterSource('platform')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          filterSource === 'platform'
                            ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md shadow-blue-200'
                            : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <Globe className="w-3 h-3 inline-block mr-1" />
                        供应链平台
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFilterSource('supplier')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          filterSource === 'supplier'
                            ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md shadow-green-200'
                            : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-green-300'
                        }`}
                      >
                        <Building2 className="w-3 h-3 inline-block mr-1" />
                        供应商供货
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFilterSource('self')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          filterSource === 'self'
                            ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-200'
                            : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-orange-300'
                        }`}
                      >
                        <Store className="w-3 h-3 inline-block mr-1" />
                        自营上架
                      </motion.button>
                    </div>
                  </div>

                  {/* 产品类型筛选 */}
                  <div className="bg-white/60 backdrop-blur-sm p-2.5 rounded-lg border border-gray-200/50">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-medium text-gray-600 min-w-[56px]">产品类型</span>
                      <div className="flex flex-wrap gap-1.5">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setFilterMode('all')}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                            filterMode === 'all'
                              ? 'bg-gray-600 text-white shadow-sm'
                              : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                          }`}
                        >
                          全部
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setFilterMode('cross-border')}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                            filterMode === 'cross-border'
                              ? 'bg-blue-500 text-white shadow-sm shadow-blue-200'
                              : 'bg-gray-50 text-gray-700 hover:bg-blue-50 border border-gray-200'
                          }`}
                        >
                          🌏 跨境电商
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setFilterMode('cps')}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                            filterMode === 'cps'
                              ? 'bg-purple-500 text-white shadow-sm shadow-purple-200'
                              : 'bg-gray-50 text-gray-700 hover:bg-purple-50 border border-gray-200'
                          }`}
                        >
                          💰 CPS分销
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setFilterMode('knowledge')}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                            filterMode === 'knowledge'
                              ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-200'
                              : 'bg-gray-50 text-gray-700 hover:bg-indigo-50 border border-gray-200'
                          }`}
                        >
                          📚 知识付费
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setFilterMode('medicine')}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                            filterMode === 'medicine'
                              ? 'bg-green-500 text-white shadow-sm shadow-green-200'
                              : 'bg-gray-50 text-gray-700 hover:bg-green-50 border border-gray-200'
                          }`}
                        >
                          💊 药品保健
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setFilterMode('normal')}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                            filterMode === 'normal'
                              ? 'bg-gray-600 text-white shadow-sm'
                              : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                          }`}
                        >
                          📦 普通商品
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setFilterMode('local-life')}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                            filterMode === 'local-life'
                              ? 'bg-orange-500 text-white shadow-sm shadow-orange-200'
                              : 'bg-gray-50 text-gray-700 hover:bg-orange-50 border border-gray-200'
                          }`}
                        >
                          🏪 本地生活
                        </motion.button>
                      </div>
                    </div>
                  </div>

                  {/* 进货形式筛选 */}
                  <div className="bg-white/60 backdrop-blur-sm p-2.5 rounded-lg border border-gray-200/50">
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="flex items-center gap-2 min-w-[56px]">
                        <span className="text-xs font-medium text-gray-600">进货形式</span>
                        {filterSupplyMethods.length > 0 && (
                          <span className="px-1.5 py-0.5 bg-blue-500 text-white text-[10px] rounded-full font-medium">
                            {filterSupplyMethods.length}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-1.5 flex-1">
                        {supplyMethods.map(method => (
                          <motion.button
                            key={method}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => toggleSupplyMethod(method)}
                            className={`px-2.5 py-1 text-[11px] rounded-md font-medium transition-all ${
                              filterSupplyMethods.includes(method)
                                ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-sm shadow-blue-200'
                                : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                            }`}
                          >
                            {method}
                          </motion.button>
                        ))}
                      </div>
                      {filterSupplyMethods.length > 0 && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setFilterSupplyMethods([])}
                          className="px-2.5 py-1 text-[11px] bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition-all font-medium border border-red-200"
                        >
                          <XCircle className="w-3 h-3 inline-block mr-0.5" />
                          清空
                        </motion.button>
                      )}
                    </div>
                  </div>

                  {/* 标签筛选 */}
                  <div className="bg-white/60 backdrop-blur-sm p-2.5 rounded-lg border border-gray-200/50">
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="flex items-center gap-2 min-w-[56px]">
                        <span className="text-xs font-medium text-gray-600">标签筛选</span>
                        {filterTags.length > 0 && (
                          <span className="px-1.5 py-0.5 bg-purple-500 text-white text-[10px] rounded-full font-medium">
                            {filterTags.length}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-1.5 flex-1">
                        {allTags.map(tag => (
                          <motion.button
                            key={tag}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => toggleTag(tag)}
                            className={`px-2.5 py-1 text-[11px] rounded-md font-medium transition-all ${
                              filterTags.includes(tag)
                                ? getTagColor(tag) + ' shadow-sm'
                                : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                            }`}
                          >
                            {tag}
                          </motion.button>
                        ))}
                      </div>
                      {filterTags.length > 0 && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setFilterTags([])}
                          className="px-2.5 py-1 text-[11px] bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition-all font-medium border border-red-200"
                        >
                          <XCircle className="w-3 h-3 inline-block mr-0.5" />
                          清空
                        </motion.button>
                      )}
                    </div>
                  </div>

                  {/* 分类筛选 */}
                  <div className="bg-white/60 backdrop-blur-sm p-2.5 rounded-lg border border-gray-200/50">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-medium text-gray-600 min-w-[56px]">分类</span>
                      <div className="flex flex-wrap gap-1.5">
                        {categories.map(category => (
                          <motion.button
                            key={category}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFilterCategory(category === '全部' ? 'all' : category)}
                            className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                              filterCategory === (category === '全部' ? 'all' : category)
                                ? 'bg-purple-500 text-white shadow-sm shadow-purple-200'
                                : 'bg-gray-50 text-gray-700 hover:bg-purple-50 border border-gray-200'
                            }`}
                          >
                            {category}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 搜索框与视图切换 - 移到最下方 */}
          <div className="p-4 bg-gradient-to-r from-purple-50/50 to-blue-50/50 border-t border-purple-100/50">
            <div className="flex items-center gap-3">
              {/* 搜索框 */}
              <div className="relative group flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
                <input
                  type="text"
                  placeholder="✨ AI智能搜索产品、供应商、品类..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-10 py-3 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/80 backdrop-blur-sm placeholder:text-purple-300 transition-all shadow-sm hover:shadow-md"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                )}
              </div>
              
              {/* 结果统计 */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 px-3 py-2 bg-white rounded-lg shadow-sm border border-purple-100">
                  <Database className="w-4 h-4 text-purple-600" />
                  <span className="text-sm text-gray-600 whitespace-nowrap">
                    共 <span className="font-bold text-purple-600">{filteredProducts.length}</span> 个产品
                  </span>
                </div>
                {filterSource !== 'all' && (
                  <span className="px-2 py-2 bg-blue-100 text-blue-700 text-xs rounded-lg font-medium border border-blue-200 whitespace-nowrap">
                    {filterSource === 'platform' ? '🌐 供应链平台' : filterSource === 'supplier' ? '🏢 供应商供货' : '🏪 自营上架'}
                  </span>
                )}
              </div>
              
              {/* 视图切换 */}
              <div className="flex gap-1.5 bg-white p-1 rounded-lg shadow-sm border border-purple-100">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-all ${
                    viewMode === 'list'
                      ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                  }`}
                >
                  <List className="w-4 h-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-all ${
                    viewMode === 'grid'
                      ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
