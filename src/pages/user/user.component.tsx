import { Table } from 'loglines-component'
import { getUserSummaryHeader } from './user.static'
import { IUser } from '../../repository/interface/user.interface'
import useUser from './user.service'
import { TabMaster } from 'loglines-component'
import { RowOptionUser } from './components/option/option.component'
import ActionConfirmation from './components/modal/action-confirmation.component'

const User = () => {
    const {
        userData,
        tabItems,
        loading,
        selectedTabItem,
        fetchParam,
        setTabFilter,
        handleSearch,
        handlePagination,
        modalData,
        setModalData,
        modalActionConfirmation,
        executeAction,
        setLoading,
        t,
    } = useUser()

    return (
        <div className="container-global content-full-height flex 3k:h-[calc((100vh-110px)/1.5)]">
            <div className="flex flex-grow flex-col">
                <TabMaster
                    items={tabItems || []}
                    tabFilter={selectedTabItem}
                    onChange={(item) => setTabFilter(item)}
                    //  search ----------------------------------------------------------------
                    useSearch={true}
                    placeHolderSearch={t('user.search_user')}
                    containerSearchClassName={'flex-1 !max-w-[300px]'}
                    initialSearch={fetchParam.search}
                    onSearchSubmit={(values) => handleSearch(values)}
                />
                {/* Table */}
                <Table<IUser>
                    headers={getUserSummaryHeader(t)}
                    data={userData}
                    loading={loading}
                    nextHandling={(page) => {
                        handlePagination(page)
                    }}
                    previousHandling={(page) => {
                        handlePagination(page)
                    }}
                    usePagination={false}
                    // meta3={userMeta}
                    moduleTitle={'User'}
                    variantButtonExport="brand-v2-inverse"
                    className="themes-bg-chalkwhite-v3"
                    rowOptionComponent={(rowData, closeHandling) => (
                        <RowOptionUser
                            closeHandling={closeHandling}
                            rowData={rowData}
                            setLoading={setLoading}
                            modalActionConfirmation={modalActionConfirmation}
                            setModalData={setModalData}
                            executeAction={executeAction}
                            t={t}
                        />
                    )}
                    classNameRowOptionOverlay="inline-block whitespace-nowrap !w-[160px] 3k:!w-[220px] !text-left !p-0 !overflow-hidden !border-gray-100 !shadow-md"
                />
            </div>
            <ActionConfirmation
                modalService={modalActionConfirmation}
                onConfirm={executeAction}
                title={modalData.title}
                description={modalData.description}
                action={modalData.action}
            />
        </div>
    )
}

export default User
