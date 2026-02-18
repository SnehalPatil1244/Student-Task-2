const cl = console.log;

const StdForm = document.getElementById('StdForm')
const stdContainer = document.getElementById('stdContainer')
const fnamecontrol = document.getElementById('fname')
const lnamecontrol = document.getElementById('lname')
const emailcontrol = document.getElementById('email')
const contactcontrol = document.getElementById('contact')
const addstdbtn = document.getElementById('addstdbtn')
const updatestdbtn = document.getElementById('updatestdbtn')

function snackbar(msg){
    Swal.fire({
    title : msg,
    icon : `success`,
    timer : 3000

})
}

//carate unid
const uuid = () => {
  return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
    /[xy]/g,
    character => {
      const random = (Math.random() * 16) | 0
      const value = character === 'x' ? random : (random & 0x3) | 0x8
      return value.toString(16)
    }
  )
}

const stdArr = [
  {
    
    fname: "may",
    lname: "Doe",
    email: "May@gmail.com",
    contact: "9876543210",
    stdid: "a1b2c3d4-1a2b-4c5d-9e10-111213141516"
  },
  {
    fname: "Snehal",
    lname: "Patil",
    email: "snehal.patil@gmail.com",
    contact: "9123456780",
    stdid: "b2c3d4e5-2b3c-4d6e-8f11-212223242526"
  },
  {
    
    fname: "june",
    lname: "Doe",
    email: "june@gmail.com",
    contact: "9988776655",
    stdid: "c3d4e5f6-3c4d-4e7f-9a12-313233343536"
  },
  {
    
    fname: "rohit",
    lname: "sharma",
    email: "Rohit@gmail.com",
    contact: "9012345678",
    stdid: "d4e5f6a7-4d5e-4f8a-bc13-414243444546"
  }
];

function createlists(arr){
    let result = ''
    arr.forEach((ele,i)=>{
        result +=                       ` <tr id="${ele.stdid}">
                                            <td>${i+ 1}</td>
                                            <td>${ele.fname} ${ele.lname}</td>
                                            <td>${ele.email}</td>
                                            <td>${ele.contact}</td>
                                            <td class="text-center">
                                    <i  onclick="onEdit(this)"
                                     class="fa-solid fa-pen-to-square fa-2x text-success" role="button"></i>
                                            </td>
                                            <td class="text-center">
                                    <i onclick="onRemove(this)"
                                     class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
                                            </td>
                                        </tr>`
    })
    const stdContainer =  document.getElementById('stdContainer')
    stdContainer.innerHTML = result;
}
createlists(stdArr);

//create
function onstudentadd(eve){
    eve.preventDefault()
    let Std_Obj = {
        fname : fnamecontrol.value,
        lname : lnamecontrol.value,
        email : emailcontrol.value,
        contact : contactcontrol.value,
        stdid : uuid()
    }
    stdArr.push(Std_Obj)
    StdForm.reset()

    let tr = document.createElement('tr')
    tr.id = Std_Obj.stdid
    tr.innerHTML = `
                                            <td>${stdArr.length}</td>
                                            <td>${Std_Obj.fname} ${Std_Obj.lname}</td>
                                            <td>${Std_Obj.email}</td>
                                            <td>${Std_Obj.contact}</td>
                                            <td class="text-center">
                                    <i onclick="onEdit(this)"
                                     class="fa-solid fa-pen-to-square fa-2x text-success" role="button"></i>
                                            </td>
                                            <td class="text-center">
                                    <i  onclick="onRemove(this)"
                                    class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
                                            </td>
    `
    stdContainer.append(tr)
    snackbar(`New Todo Item  ${Std_Obj.fname} ${Std_Obj.lname} is Added Successfully!!! `)
}



// delete

function onRemove(ele){
     let REMOVE_ID = ele.closest('tr').id
    let getconfirm = confirm(`Are You sure You Want id ${REMOVE_ID} is remove`)
    if(getconfirm){
         let getindex = stdArr.findIndex((s)=>{
       return s.stdid === REMOVE_ID
    })
    stdArr.splice(getindex,1)
    ele.closest('tr').remove()

    let AllTds = [...document.querySelectorAll('#stdContainer tr td:first-child')]
    AllTds.forEach((td,i)=>{
        td.innerHTML= i  + 1
    })

     snackbar(`The Student ${REMOVE_ID} is Remove Successfully!!!`)

    }
   }

   //edit
     let EDIT_ID;
   function onEdit(ele){
    EDIT_ID = ele.closest('tr').id
    let EDIT_OBJ = stdArr.find((s)=>{
        return s.stdid == EDIT_ID
    })
    fnamecontrol.value = EDIT_OBJ.fname;
    lnamecontrol.value = EDIT_OBJ.lname;
    emailcontrol.value = EDIT_OBJ.email;
    contactcontrol.value = EDIT_OBJ.contact;
    addstdbtn.classList.add('d-none')
    updatestdbtn.classList.remove('d-none')
    

   }

   function onstdupdate(ele){
   let UPDATED_OBJ = {
    fname : fnamecontrol.value,
    lname :lnamecontrol.value,
    email : emailcontrol.value,
    contact : contactcontrol.value,
    stdid : EDIT_ID

    }
    StdForm.reset()
    let getindex = stdArr.findIndex((s)=>{
        return s.stdid === EDIT_ID
    })
    stdArr[getindex] = UPDATED_OBJ;
    let tr = [...document.getElementById(EDIT_ID).children]

    tr[1].innerText = `${UPDATED_OBJ.fname} ${UPDATED_OBJ.lname}`
    tr[2].innerText = `${UPDATED_OBJ.email}`
    tr[3].innerText = `${UPDATED_OBJ.contact}`

    addstdbtn.classList.remove('d-none')
    updatestdbtn.classList.add('d-none')

    snackbar(`The Student ${UPDATED_OBJ.fname} ${UPDATED_OBJ.lname} is Updated Successfully!!!`)
   }

   StdForm.addEventListener('submit',onstudentadd)
   updatestdbtn.addEventListener('click',onstdupdate)


