const back = document.querySelector(".back");
const input = document.querySelector("input");
const keypadButton = document.querySelector(".keyboard");
const confirmDiv = document.querySelector(".confirmContainer");
const changeReceiverbtn = document.querySelector(".transcation-amount button");
const receiverDetails = document.querySelector(".send-to-details");

const randomUser = Math.round(Math.random() * 6);

const list_of_contact = {
  1: {
    Class_name: "contact_a favour",
    account_name: "Dribble Pro",
    account_number: "1234567890",
    image: "img/user/IMG_3516.JPG",
    activity: "bitcoin",
  },
  2: {
    Class_name: "contact_b favour",
    account_name: "Syaiful Rjial",
    account_number: "1982345670",
    image: "img/user/IMG_3516.JPG",
    activity: "dollar",
  },
  3: {
    Class_name: "contact_c favour",
    account_name: "Radical Nerd",
    account_number: "4561782903",
    image: "img/user/IMG_3517.JPG",
    activity: "dollar",
  },
  4: {
    Class_name: "contact_d favour",
    account_name: "Tosin Florida",
    account_number: "5126378904",
    image: "img/user/IMG_3518.JPG",
    activity: "paypal",
  },
  5: {
    Class_name: "contact_e favour",
    account_name: "Akanji Samuel",
    account_number: "9345267810",
    image: "img/user/IMG_3520.JPG",
    activity: "apple-pay",
  },
  6: {
    Class_name: "contact_f favour",
    account_name: "Tobi Nation",
    account_number: "2341567890",
    image: "img/user/IMG_3516.JPG",
    activity: "ethereum",
  },
};

changeReceiverbtn.addEventListener("click", () => {
  // console.log(
  //   list_of_contact[Math.round(Math.random() * 6)],
  //   receiverDetails.children[0],
  //   receiverDetails.children[1],
  // );
  console.log(receiverDetails.children[0].children[1])
  receiverDetails.children[0].children[0].attributes.item[0] = list_of_contact[Math.round(Math.random() * 6)].image
  receiverDetails.children[1].children[0].textContent = list_of_contact[randomUser].account_name
  receiverDetails.children[1].children[1].textContent = list_of_contact[randomUser].account_number
  // receiverDetails.children[0].className =
  // list_of_contact[Math.round(Math.random() * 6)];
});
// BACK BUTTON
back.addEventListener("click", prevPage);
function prevPage() {
  console.log(window.history.back());
}

// keypadButton.forEach((digits) => {
//   digits.addEventListener("click", () => {
//     if (
//       digits.className === "back" ||
//       digits.className === "support" ||
//       digits.textContent === "Change"
//     ) {
//       digits.removeEventListener("click", () => {});
//     } else {
//       if (digits.textContent === "x") {
//         const app = input.value.slice(0, -1);
//         input.value = app;
//       } else {
//         input.append((input.value = input.value.concat(digits.textContent)));
//       }
//     }
//   });
//   // for (let index = 0; index < digits.children.length; index++) {
//   //   const element = digits.children[index];
//   //   element.addEventListener("click", () => {
//   //     // input.addEventListener("input", ()=>{
//   //     //   console.log(input.value)
//   //     // })

//   //     // console.log(input.value, input.innerText);

//   //     input.append(
//   //      (input.value = input.value.concat(element.textContent))
//   //     );
//   //     // input.app;
//   //     digits.children[9].addEventListener("click", ()=>{
//   //         const apple = input.value.slice(0, -1)
//   //         input.value = 22
//   //       console.log(digits.children[9])
//   //     console.log(input.value, apple)
//   //     });
//   //   });
//   // }
// });

const numButton = keypadButton.children;
for (let index = 0; index < numButton.length; index++) {
  const element = numButton[index];

  // All number button eventlistner
  element.addEventListener("click", () => {
    // Cancel Button
    if (element.textContent === "x") {
      const backspace = input.value.slice(0, -1);
      input.value = backspace;
    }
    // Done button
    else if (element.textContent === "Done") {
      // Show the confirm Page
      confirmDiv.style.display = "flex";

      // Checking for empty input
      if (input.value === "") {
        // Change the Text and hide the display of payment-info
        confirmDiv.children[0].textContent = "Please enter an amount";
        document.querySelector(".payment-amount-info").style.display = "none";
        document.querySelector(".send-to-info").style.display = "none";
      } else {
        // Show the display of payment-info and adding naira sign to it
        confirmDiv.children[0].textContent = "Confirm this Payment";
        document.querySelector(".payment-amount-info").style.display = "flex";
        document.querySelector(".send-to-info").style.display = "flex";
        document.querySelector(".payment-amount-info").children[1].textContent =
          `₦` + input.value;

        // The continue button
        document
          .querySelector(".next-process")
          .children[0].addEventListener("click", () => {
            alert.name = "NewPay";
            alert(
              "You sent " +
                `₦` +
                input.value +
                " to " +
                document.querySelector(".name").textContent,
            );
            setTimeout(() => {
              confirmDiv.style.display = "none";
              // window.location.href = "dashboard.html"
            }, 200);
            // let balance = Number(localStorage.getItem("balance"))
            // balance -= Number(input.value)
            // console.log(localStorage.setItem("balance", balance))
          });
      }

      // The cancel button to remove the confirm screen wen you click done
      document
        .querySelector(".next-process")
        .children[1].addEventListener("click", () => {
          confirmDiv.style.display = "none";
        });

      // Linking the Send-to name to the confirm name
      document.querySelector(".send-to-info").children[1].textContent =
        document.querySelector(".name").textContent;
    } else {
      // Add the number to the input
      input.append((input.value = input.value.concat(element.textContent)));
    }
  });
}
