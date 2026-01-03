
    // {/* variable's and type's of variables */
    // //   var - it will support intialization / declaration / reuse / re-intialization / re- decleration
    // // let
    // // con
    // //   1. var (syntax - var var_name = value)
    //      var a = 10 // intialization , decleration
    //      console.log(a);
    //      document.writeln(a + "<br>") //break condition i used by learning from chatgpt
    //      a = 20  // re-use , re intialization
    //      console.log(a);
    //      document.writeln(a + "<br>")
    //      var a = 25 // re decleration
    //      console.log(a);
    //      document.writeln(a + "<br>")
    //      let b = 10 // intialization , declaration
    //      console.log(b);
    //      document.writeln(b + "<br>")
    //      b = 20 // re-use , re-intialization
    //      console.log(b);
    //      document.writeln(b + "<br>")
    //      const c = 30 // intialization , declaration
    //      console.log(c);
    //      document.writeln(c + "<br>")         
    // }
    {/*TASK -1 FROM JAVASCRIPT */
       document.writeln( "DECREMENT OPERATOR" + "<br>")
       document.writeln ("<pre>" + "POST - DECREMENT :- storing or using the value first and performing decrement operator next." + "<br>")
       document.writeln("PRE - DECREMENT :- performing the decrement operator first and then storing or using the decremented value " + "<br>")
        
      document.writeln("<h3>Q1 (EXPLANATION):-</h3>"  + "<BR>")
      document.writeln (" console was looking for a , b and first it will search for a . " + "<br>")
      document.writeln (" Now , a is instialized in variable side and the value will be null for now and then it goes to next line where a is present in the value side and it perform decrement operation " + "<br>")
      document.writeln (" as we see that the element we are looking for is not present in left side it will go to 29 th line and then a will become 4 (because it is post increment after incrementing value it will look  the element is present in variable side or not)" + "<br>")
      document.writeln (" for b frst it will see b variablr present in variable side and then it will see the value on value side it is a-- , here a is 5 and - 1 it will be 4 . the value stored in b will be 4" + "<br>")
      let a = 5;
      let b= a--;
      console.log(a , b);
      document.writeln(a + " " + b + "<br>")
      document.writeln("<h3>Q2 (EXPLANATION):-</h3>" + "<BR>")
      document.writeln (" Console is looking for 'x' and 'y' and 'x' is initialized with value 4 with 'x' variable inleft side and in next line the pre decrement operation has been done for x where 'x' is 3 and for 'y' the pre decrement is happened for the value of 'x' so it also become 3." + "<br>")
      let x = 4;
      let y = --x;
      console.log(x, y);
      document.writeln(x + " " + y + "<br>")
      document.writeln("<h3>Q3 (EXPLANATION):-</h3>" + "<BR>")
      document.writeln(" console was looking for p , q and first it will search for p . " + "<br>")
      document.writeln(" Now , p is instialized in variable side and the value will be null for now and then it goes to next line where p is present in the value side " + "<br>")
      document.writeln(" and it perform decrement operation as we see that the element we are looking for is not present in left side it will go to 29 th line and then 'p' will become 4 (because it is post increment after incrementing value it will look  the element is present in variable side or not)" + "<br>")
      document.writeln(" for 'q'' frst it will see 'q' variable present in variable side and then it will see the value on value side it is p-- , here a is 5 and - 1 it will be 4 . the value stored in 'q' will be 4" + "<br>")
      let p = 6;
      let q = p--;
      console.log(p, q);
      document.writeln(p + " " + q + "<br>")
      document.writeln("<h3>Q4 (EXPLANATION):-</h3>" + "<BR>")
      document.writeln(" console was looking for 'm','n','o' . for 'm' console see intialization of 7 for 'm' ." + "<br>")
      document.writeln(" Goes to next line 'n' will be storing value 7 and the post decrement happens after 'n' is intialized as 7 and 'm' will be 6." + "<br>")
      document.writeln(" For 'n' intially it is 7 and in next 'o' will be intialized as 7 and post decrement happens now 'n' become 6 . for 'o' the intial value 7" + "<br>")
      let m = 7;
      let n = m--;
      let o = n--;
      console.log(m, n, o);
      document.writeln(m + " " + n + " " + o + "<br>")
      document.writeln("<h3>Q5 (EXPLANATION):-</h3>" + "<BR>")
      document.writeln(" console was looking for 'i','j','k' . " + "<br>")
      document.writeln(" for 'i' intially it was 5 and goes to next line console will see 'j' variable in left side" + "<br>")
      document.writeln(" and pre decrement was done for 'i' so j will be storing 4 and 'i' will be intialised as 4 ." + "<br>")
      document.writeln(" for 'j' intially it was 4 now console wil goes to next line and 'k' is intialized as 4 and post decrement to 3 then 'j' will be storing value '3' and for 'k' is 4 " + "<br>")
    
      let i = 5;
      let j = --i;
      let k = j--;
      console.log(i, j, k);
      document.writeln(i + " " + j + " " + k + "<br>")
      document.writeln("<h3>Q6 (EXPLANATION):-</h3>" + "<BR>")
      document.writeln(" console was looking for 'd','e','f' . " + "<br>")
      document.writeln(" for 'd' intialy the value was 3 and console will goes to next line ." + "<br>")
      document.writeln(" here 'e' will be storing intial value of 'd' (3) AND post decrement happens for 'd' and 'd' will become 2 now." + "<br>")
      document.writeln(" And then console look for 'e' intially it was 3 and console will goes to next line in variable side it is f and it is pre decrement(storing the decremented value before going to next line) so the value for 'f' will become '2' " + "<br>")
      document.writeln(" and 'e' will also become 2" + "<br>")
      let d = 3;
      let e = d--;
      let f = --e;
      console.log(d, e, f);
      document.writeln(d + " " + e + " " + f + " ")
  }
