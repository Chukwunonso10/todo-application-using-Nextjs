

interface Modalprops {
    ModalOpen: boolean
    setModalOpen: (open: boolean)=> void
    children: React.ReactNode
}

export default function Modal({ ModalOpen, setModalOpen, children }:Modalprops) {
    
    return (
            <div className={`modal  ${ModalOpen ? "modal-open" : " "}`}>
                <div className="modal-box relative">
                    <button onClick={()=>setModalOpen(false)} className="btn btn-sm btn-circle absolute right-2 top-2">✕</button>
                    {children}
                </div>
            </div>
    )
}